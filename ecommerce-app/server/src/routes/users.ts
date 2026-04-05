import { Router } from 'express';
import { userController } from '../controllers/userController';
import { authenticate } from '../middleware/auth';
import { requireRole } from '../middleware/rbac';

const router = Router();

router.get('/', authenticate, requireRole('admin'), userController.list);
router.get('/:id', authenticate, requireRole('admin'), userController.getById);
router.patch('/:id/status', authenticate, requireRole('admin'), userController.updateStatus);
router.patch('/me/theme', authenticate, userController.updateTheme);

export default router;
