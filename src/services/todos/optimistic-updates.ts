// src/services/todos/optimistic-updates.ts
import { Task, CreateTaskRequest, UpdateTaskRequest } from '@/types';

// Optimistic update handler for creating a task
export const createTaskOptimisticUpdate = (
  request: CreateTaskRequest,
  userId: string
): Task => {
  const optimisticTask: Task = {
    id: `optimistic_${Date.now()}`, // Temporary ID
    title: request.title,
    completed: false,
    createdAt: new Date(),
    updatedAt: new Date(),
    userId
  };

  return optimisticTask;
};

// Optimistic update handler for updating a task
export const updateTaskOptimisticUpdate = (
  currentTask: Task,
  request: UpdateTaskRequest
): Task => {
  return {
    ...currentTask,
    ...request,
    updatedAt: new Date()
  };
};

// Optimistic update handler for toggling task completion
export const toggleTaskCompletionOptimisticUpdate = (
  currentTask: Task
): Task => {
  return {
    ...currentTask,
    completed: !currentTask.completed,
    updatedAt: new Date()
  };
};

// Optimistic update handler for deleting a task
export const deleteTaskOptimisticUpdate = (
  tasks: Task[],
  taskId: string
): Task[] => {
  return tasks.filter(task => task.id !== taskId);
};