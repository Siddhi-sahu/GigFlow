import { Router } from 'express';
import {
  getLeads,
  getLead,
  createLead,
  updateLead,
  deleteLead,
  exportLeadsCSV,
} from '../controllers/lead.controller';
import { protect, adminOnly } from '../middleware/auth';
import { validateRequest } from '../middleware/validate';
import {
  createLeadValidator,
  leadIdValidator,
  listLeadsValidator,
  updateLeadValidator,
} from '../validators/lead.validators';

const router = Router();

// All lead routes require login
router.use(protect);

router.get('/export', listLeadsValidator, validateRequest, exportLeadsCSV);
router.get('/', listLeadsValidator, validateRequest, getLeads);
router.get('/:id', leadIdValidator, validateRequest, getLead);
router.post('/', createLeadValidator, validateRequest, createLead);
router.put('/:id', updateLeadValidator, validateRequest, updateLead);
router.delete('/:id', adminOnly, leadIdValidator, validateRequest, deleteLead);

export default router;
