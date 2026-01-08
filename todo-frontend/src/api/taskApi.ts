import type { Task } from "../types/Task";

const BASE_URL = 'http://localhost:3000/api/tasks';

export async function fetchTasks(): Promise<Task[]> {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error('Failed to fetch tasks');
  return res.json();
}

export async function createTask(title: string): Promise<Task> {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title })
  });
  if (!res.ok) throw new Error('Failed to create task');
  return res.json();
}

export async function completeTask(id: string): Promise<void> {
  await fetch(`${BASE_URL}/${id}/complete`, { method: 'PATCH' });
}

export async function deleteTask(id: string): Promise<void> {
  await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
}
