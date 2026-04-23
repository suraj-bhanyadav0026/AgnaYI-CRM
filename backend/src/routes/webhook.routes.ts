import { Router } from 'express';
import { handleIncomingWebhook } from '../controllers/webhook.controller';

const router = Router();

// n8n sends POST request here
router.post('/n8n', handleIncomingWebhook);

export default router;
