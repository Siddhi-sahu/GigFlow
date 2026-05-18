import { Response } from 'express';
import { AuthRequest, LeadSource, LeadStatus } from '../types';
import Lead, { ILead } from '../models/Lead';
import { ApiError, asyncHandler } from '../middleware/errorHandler';

interface LeadQuery {
  status?: LeadStatus;
  source?: LeadSource;
  search?: string;
  sort?: 'latest' | 'oldest';
  page?: string;
  limit?: string;
}

const buildLeadFilter = (req: AuthRequest): Record<string, unknown> => {
  const { status, source, search } = req.query as LeadQuery;
  const filter: Record<string, unknown> = {};

  if (status) filter.status = status;
  if (source) filter.source = source;
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
    ];
  }

  if (req.user?.role === 'sales') {
    filter.createdBy = req.user.id;
  }

  return filter;
};

const ensureLeadAccess = (req: AuthRequest, lead: ILead): void => {
  if (req.user?.role === 'sales' && lead.createdBy.toString() !== req.user.id) {
    throw new ApiError(403, 'Not authorized to access this lead');
  }
};

const getLeadOrThrow = async (id: string): Promise<ILead> => {
  const lead = await Lead.findById(id);
  if (!lead) {
    throw new ApiError(404, 'Lead not found');
  }

  return lead;
};

const csvEscape = (value: string): string => `"${value.replace(/"/g, '""')}"`;

// GET /api/leads
export const getLeads = asyncHandler<AuthRequest>(async (req, res: Response) => {
  const { sort = 'latest', page = '1', limit = '10' } = req.query as LeadQuery;
  const filter = buildLeadFilter(req);

  const sortOrder = sort === 'oldest' ? 1 : -1;
  const pageNum = Number.parseInt(page, 10);
  const limitNum = Number.parseInt(limit, 10);
  const skip = (pageNum - 1) * limitNum;

  const [leads, total] = await Promise.all([
    Lead.find(filter)
      .populate('createdBy', 'name email')
      .sort({ createdAt: sortOrder })
      .skip(skip)
      .limit(limitNum),
    Lead.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    data: leads,
    pagination: {
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum),
    },
  });
});

// GET /api/leads/:id
export const getLead = asyncHandler<AuthRequest>(async (req, res: Response) => {
  const lead = await getLeadOrThrow(String(req.params.id));
  ensureLeadAccess(req, lead);
  await lead.populate('createdBy', 'name email');

  res.status(200).json({ success: true, data: lead });
});

// POST /api/leads
export const createLead = asyncHandler<AuthRequest>(async (req, res: Response) => {
  if (!req.user) {
    throw new ApiError(401, 'Not authorized');
  }

  const { name, email, status, source } = req.body;
  const lead = await Lead.create({
    name,
    email,
    status: status || 'New',
    source,
    createdBy: req.user.id,
  });

  res.status(201).json({ success: true, data: lead });
});

// PUT /api/leads/:id
export const updateLead = asyncHandler<AuthRequest>(async (req, res: Response) => {
  const lead = await getLeadOrThrow(String(req.params.id));
  ensureLeadAccess(req, lead);

  const { name, email, status, source } = req.body;
  const updated = await Lead.findByIdAndUpdate(
    String(req.params.id),
    { name, email, status, source },
    { new: true, runValidators: true }
  ).populate('createdBy', 'name email');

  res.status(200).json({ success: true, data: updated });
});

// DELETE /api/leads/:id  (admin only — enforced in route)
export const deleteLead = asyncHandler<AuthRequest>(async (req, res: Response) => {
  const lead = await getLeadOrThrow(String(req.params.id));
  await lead.deleteOne();

  res.status(200).json({ success: true, message: 'Lead deleted' });
});

// GET /api/leads/export  (CSV)
export const exportLeadsCSV = asyncHandler<AuthRequest>(async (req, res: Response) => {
  const { sort = 'latest' } = req.query as LeadQuery;
  const sortOrder = sort === 'oldest' ? 1 : -1;
  const leads = await Lead.find(buildLeadFilter(req)).sort({ createdAt: sortOrder });

  const header = 'Name,Email,Status,Source,Created At\n';
  const rows = leads
    .map((lead) =>
      [
        lead.name,
        lead.email,
        lead.status,
        lead.source,
        lead.createdAt.toISOString(),
      ].map(csvEscape).join(',')
    )
    .join('\n');

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename=leads.csv');
  res.status(200).send(header + rows);
});
