import { Router } from 'express';
import { disputeController } from '../controllers/disputeController';
import { authenticate } from '../middleware/auth';
import { requireRole } from '../middleware/rbac';

const router = Router();

router.post('/', authenticate, disputeController.create);
router.get('/', authenticate, requireRole('admin'), disputeController.list);
router.patch('/:id', authenticate, requireRole('admin'), disputeController.resolve);

export default router;
