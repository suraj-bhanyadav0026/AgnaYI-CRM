import { Router } from 'express';
import { getDashboardStats } from '../controllers/report.controller';
import { authenticate, authorizeRole } from '../middlewares/auth.middleware';

const router = Router();

router.use(authenticate);
router.get('/dashboard', getDashboardStats);

export default router;
