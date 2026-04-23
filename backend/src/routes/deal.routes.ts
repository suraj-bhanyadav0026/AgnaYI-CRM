import { Router } from 'express';
import { createDeal, getDeals, updateDealStage } from '../controllers/deal.controller';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();

router.use(authenticate);

router.post('/', createDeal);
router.get('/', getDeals);
router.put('/:id/stage', updateDealStage);

export default router;
