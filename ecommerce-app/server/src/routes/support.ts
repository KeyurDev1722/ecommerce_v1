import { Router } from 'express';
import { supportController } from '../controllers/supportController';
import { authenticate } from '../middleware/auth';

const router = Router();

router.get('/', authenticate, supportController.listTickets);
router.get('/:id', authenticate, supportController.getTicket);

export default router;
