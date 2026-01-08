import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchTasks, completeTask, deleteTask } from '../api/taskApi';
import { TaskItem } from './TaskItem';

export function TaskList() {
  const queryClient = useQueryClient();

  const { data: tasks, isLoading, error } = useQuery({
    queryKey: ['tasks'],
    queryFn: fetchTasks
  });

  const completeMutation = useMutation({
    mutationFn: completeTask,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks'] })
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTask,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks'] })
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading tasks</p>;

  return (
    <ul>
      {tasks?.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onComplete={() => completeMutation.mutate(task.id)}
          onDelete={() => deleteMutation.mutate(task.id)}
        />
      ))}
    </ul>
  );
}
