import { Router } from 'express';
import { TaskController } from '../controllers/TaskController';

const router = Router();
const controller = new TaskController();

router.get('/tasks', controller.getAllTasks);
router.post('/tasks', controller.createTask);
router.patch('/tasks/:id/complete', controller.completeTask);
router.delete('/tasks/:id', controller.deleteTask);

export default router;
