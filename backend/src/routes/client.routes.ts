import { Router } from 'express';
import { createClient, getClients, getClientById } from '../controllers/client.controller';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();

router.use(authenticate);

router.post('/', createClient);
router.get('/', getClients);
router.get('/:id', getClientById);

export default router;
