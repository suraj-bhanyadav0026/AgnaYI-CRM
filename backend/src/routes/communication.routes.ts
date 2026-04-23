import { Router } from 'express';
import { logInteraction, getInteractions, sendSms } from '../controllers/communication.controller';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();

router.use(authenticate);
router.post('/log', logInteraction);
router.get('/', getInteractions);
router.post('/sms', sendSms);

export default router;
