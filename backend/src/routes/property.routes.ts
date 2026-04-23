import { Router } from 'express';
import { createProperty, getProperties, getPropertyById, updatePropertyStatus } from '../controllers/property.controller';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();

// Publicly accessible for listing and details (if needed for website integration)
router.get('/', getProperties);
router.get('/:id', getPropertyById);

// Protected routes
router.use(authenticate);
router.post('/', createProperty);
router.put('/:id/status', updatePropertyStatus);

export default router;
