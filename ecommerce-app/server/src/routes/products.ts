import { Router } from 'express';
import { productController } from '../controllers/productController';
import { authenticate } from '../middleware/auth';
import { requireRole } from '../middleware/rbac';
import { upload } from '../middleware/upload';

const router = Router();

router.get('/', productController.list);
router.get('/:slug', productController.getBySlug);
router.post('/', authenticate, requireRole('admin', 'vendor'), upload.array('images', 10), productController.create);
router.put('/:id', authenticate, requireRole('admin', 'vendor'), productController.update);
router.delete('/:id', authenticate, requireRole('admin'), productController.delete);

export default router;
