import { Request, Response } from 'express';
import { TaskService } from '../service/TaskService';

export class TaskController {
  private service: TaskService;

  constructor() {
    this.service = new TaskService();
  }

  createTask = async (req: Request, res: Response) => {
    const { title } = req.body;
    if (!title) return res.status(400).json({ error: 'Name is required' });

    const task = await this.service.createTask(title);
    res.status(201).json(task);
  };

  getAllTasks = async (_req: Request, res: Response) => {
    const tasks = await this.service.getAllTasks();
    res.json(tasks);
  };

  completeTask = async (req: Request, res: Response) => {
    const { id } = req.params;
    const task = await this.service.completeTask(id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  };

  deleteTask = async (req: Request, res: Response) => {
    const { id } = req.params;
    await this.service.deleteTask(id);
    res.status(204).send();
  };
}
