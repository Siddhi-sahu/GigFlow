import { Response } from 'express';
import { AuthRequest } from '../types';
import Lead from '../models/Lead';

// GET /api/leads
export const getLeads = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { status, source, search, sort = 'latest', page = '1', limit = '10' } = req.query;

        const filter: Record<string, unknown> = {};

        if (status) filter.status = status;
        if (source) filter.source = source;
        if (search) {
        filter.$or = [
            { name:  { $regex: search, $options: 'i' } },
            { email: { $regex: search, $options: 'i' } },
        ];
        }

        // Sales users only see their own leads
        if (req.user?.role === 'sales') {
        filter.createdBy = req.user.id;
        }

        const sortOrder = sort === 'oldest' ? 1 : -1;
        const pageNum   = parseInt(page as string, 10);
        const limitNum  = parseInt(limit as string, 10);
        const skip      = (pageNum - 1) * limitNum;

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
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error', error });
    }
};

// GET /api/leads/:id
export const getLead = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const lead = await Lead.findById(req.params.id).populate('createdBy', 'name email');
        if (!lead) {
        res.status(404).json({ success: false, message: 'Lead not found' });
        return;
        }

        // Sales can only view their own leads
        if (req.user?.role === 'sales' && String(lead.createdBy) !== req.user.id) {
        res.status(403).json({ success: false, message: 'Not authorized' });
        return;
        }

        res.status(200).json({ success: true, data: lead });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error', error });
    }
};

// POST /api/leads
export const createLead = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { name, email, status, source } = req.body;

        const lead = await Lead.create({
        name,
        email,
        status: status || 'New',
        source,
        createdBy: req.user?.id,
        });

        res.status(201).json({ success: true, data: lead });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error', error });
    }
};

// PUT /api/leads/:id
export const updateLead = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const lead = await Lead.findById(req.params.id);
        if (!lead) {
        res.status(404).json({ success: false, message: 'Lead not found' });
        return;
        }

        // Sales can only update their own leads
        if (req.user?.role === 'sales' && String(lead.createdBy) !== req.user.id) {
        res.status(403).json({ success: false, message: 'Not authorized' });
        return;
        }

        const updated = await Lead.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
        });

        res.status(200).json({ success: true, data: updated });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error', error });
    }
};

// DELETE /api/leads/:id  (admin only — enforced in route)
export const deleteLead = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const lead = await Lead.findById(req.params.id);
        if (!lead) {
        res.status(404).json({ success: false, message: 'Lead not found' });
        return;
        }

        await lead.deleteOne();
        res.status(200).json({ success: true, message: 'Lead deleted' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error', error });
    }
};

// GET /api/leads/export  (CSV)
export const exportLeadsCSV = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const filter: Record<string, unknown> = {};
        if (req.user?.role === 'sales') filter.createdBy = req.user.id;

        const leads = await Lead.find(filter).populate('createdBy', 'name email');

        const header = 'Name,Email,Status,Source,Created At\n';
        const rows = leads.map(l =>
        `"${l.name}","${l.email}","${l.status}","${l.source}","${l.createdAt.toISOString()}"`
        ).join('\n');

        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', 'attachment; filename=leads.csv');
        res.status(200).send(header + rows);
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error', error });
    }
};