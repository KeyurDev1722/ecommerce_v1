import { Router } from 'express';
import { adminGroupController } from '../controllers/adminGroupController';
import { authenticate } from '../middleware/auth';
import { requireRole } from '../middleware/rbac';

const router = Router();

router.get('/', authenticate, requireRole('admin', 'support'), adminGroupController.list);
router.post('/', authenticate, requireRole('admin'), adminGroupController.create);
router.get('/:groupId/messages', authenticate, requireRole('admin', 'support'), adminGroupController.getMessages);

export default router;
