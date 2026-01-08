import { TaskRepository } from '../repos/TaskRepository';
import { Task } from '../domain/Task';
import { TaskMapper } from '../mappers/TaskMapper';
import { ITaskDTO } from '../dto/ITaskDTO';

export class TaskService {
  private repo: TaskRepository;

  constructor() {
    this.repo = new TaskRepository();
  }

  async createTask(title: string): Promise<ITaskDTO> {
    const task = await this.repo.create(title);
    return TaskMapper.toDTO(TaskMapper.toDomain(task));
  }

  async getAllTasks(): Promise<ITaskDTO[]> {
    const tasks = await this.repo.findAll();
    return tasks.map(TaskMapper.toDomain).map(TaskMapper.toDTO);
  }

  async completeTask(id: string): Promise<ITaskDTO | null> {
    const updated = await this.repo.updateCompleted(id, true);
    return updated ? TaskMapper.toDTO(TaskMapper.toDomain(updated)) : null;
  }

  async deleteTask(id: string): Promise<void> {
    await this.repo.delete(id);
  }
}
