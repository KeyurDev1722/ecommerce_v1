import { Router } from 'express';
import { paymentController } from '../controllers/paymentController';
import { authenticate } from '../middleware/auth';

const router = Router();

router.post('/initiate', authenticate, paymentController.initiate);
router.post('/mobile-payload', authenticate, paymentController.mobilePayload);
// Raw body needed for Stripe webhook signature verification
router.post('/webhook/:provider', paymentController.webhook);

export default router;
