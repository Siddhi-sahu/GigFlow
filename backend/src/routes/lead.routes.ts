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

const router = Router();

// All lead routes require login
router.use(protect);

router.get('/export', exportLeadsCSV);
router.get('/',      getLeads);
router.get('/:id',   getLead);
router.post('/',     createLead);
router.put('/:id',   updateLead);
router.delete('/:id', adminOnly, deleteLead); // admin only

export default router;