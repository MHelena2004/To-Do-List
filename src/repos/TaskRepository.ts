import { TaskModel} from '../dataScheme/TaskSchema';
import { ITaskPersistence } from '../persistence/ITaskPersistence';

export class TaskRepository {

  async create(title: string): Promise<ITaskPersistence> {
    const task = await TaskModel.create({ title });
    return task;
  }

  async findAll(): Promise<ITaskPersistence[]> {
    return TaskModel.find();
  }

  async findById(id: string): Promise<ITaskPersistence | null> {
    return TaskModel.findById(id);
  }

  async updateCompleted(
    id: string,
    completed: boolean
  ): Promise<ITaskPersistence | null> {
    return TaskModel.findByIdAndUpdate(
      id,
      { completed },
      { new: true }
    );
  }

  async delete(id: string): Promise<void> {
    await TaskModel.findByIdAndDelete(id);
  }
}
