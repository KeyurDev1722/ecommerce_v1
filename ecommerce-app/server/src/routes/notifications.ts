import { Router } from 'express';
import { notificationController } from '../controllers/notificationController';
import { authenticate } from '../middleware/auth';

const router = Router();

router.post('/fcm-token', authenticate, notificationController.registerToken);
router.get('/', authenticate, notificationController.list);
router.patch('/:id/read', authenticate, notificationController.markRead);

export default router;
