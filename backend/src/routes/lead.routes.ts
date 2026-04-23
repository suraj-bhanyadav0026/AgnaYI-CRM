import { Router } from 'express';
import { createLead, getLeads, getLeadById, updateLeadStatus } from '../controllers/lead.controller';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();

router.use(authenticate);

router.post('/', createLead);
router.get('/', getLeads);
router.get('/:id', getLeadById);
router.put('/:id/status', updateLeadStatus);

export default router;
