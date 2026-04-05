import { Router } from 'express';
import { refundController } from '../controllers/refundController';
import { authenticate } from '../middleware/auth';
import { requireRole } from '../middleware/rbac';

const router = Router();

router.post('/', authenticate, refundController.request);
router.get('/', authenticate, requireRole('admin'), refundController.list);
router.patch('/:id', authenticate, requireRole('admin'), refundController.process);

export default router;
