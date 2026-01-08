import type { Task } from '../types/Task';

interface Props {
  task: Task;
  onComplete: () => void;
  onDelete: () => void;
}

export function TaskItem({ task, onComplete, onDelete }: Props) {
  return (
    <li className={task.completed ? 'completed' : ''}>
      <span>{task.title}</span>

      <div style={{ display: 'flex', gap: '8px' }}>
        {!task.completed && (
          <button className="check-btn" onClick={onComplete}>
            ✓
          </button>
        )}

        <button className="delete-btn" onClick={onDelete}>
          ×
        </button>
      </div>
    </li>

  );
}
