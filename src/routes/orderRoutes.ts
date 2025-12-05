import { Router } from 'express';
import { OrderController } from '../controllers/OrderController';

const router = Router();
const controller = new OrderController();

router.post('/ordens', controller.create);
router.get('/ordens', controller.getAll);
router.put('/ordens/:id', controller.update);
router.delete('/ordens/:id', controller.delete);

export default router;