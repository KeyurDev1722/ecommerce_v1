import { Router } from 'express';
import { shipmentController } from '../controllers/shipmentController';
import { authenticate } from '../middleware/auth';
import { requireRole } from '../middleware/rbac';

const router = Router();

router.get('/order/:orderId', authenticate, shipmentController.getByOrder);
router.patch('/:id', authenticate, requireRole('admin'), shipmentController.updateManual);
router.post('/:id/sync', authenticate, requireRole('admin'), shipmentController.syncTracking);

export default router;
