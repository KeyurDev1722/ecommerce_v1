import { Router } from 'express';
import { orderController } from '../controllers/orderController';
import { authenticate } from '../middleware/auth';
import { requireRole } from '../middleware/rbac';

const router = Router();

router.get('/config', orderController.getConfig);
router.post('/', authenticate, orderController.create);
router.get('/', authenticate, orderController.list);
router.get('/:id', authenticate, orderController.getById);
router.patch('/:id/status', authenticate, requireRole('admin'), orderController.updateStatus);

export default router;
