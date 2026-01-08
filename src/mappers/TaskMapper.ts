import { Task } from '../domain/Task';
import { ITaskDTO } from '../dto/ITaskDTO';
import { ITaskPersistence } from '../persistence/ITaskPersistence';

export class TaskMapper {
  static toDomain(persistence: ITaskPersistence): Task {
    return new Task(
      persistence.title,
      persistence.completed,
      persistence._id.toString()
    );
  }

  static toDTO(domain: Task): ITaskDTO {
    return {
      id: domain.id,
      title: domain.title,
      completed: domain.completed
    };
  }
}
