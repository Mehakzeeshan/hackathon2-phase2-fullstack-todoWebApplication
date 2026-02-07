// Simple local state management for tasks
// In a real application, you might use React Query, SWR, or Redux for more advanced features

import { useState, useEffect } from 'react';
import { Task, TaskCreate, TaskUpdate } from '../types/Task';
import { 
  getTasks as apiGetTasks, 
  createTask as apiCreateTask, 
  updateTask as apiUpdateTask, 
  deleteTask as apiDeleteTask, 
  toggleTaskCompletion as apiToggleTaskCompletion 
} from '../services/taskApi';

interface UseTaskManagerReturn {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  createTask: (taskData: TaskCreate) => Promise<void>;
  updateTask: (id: string, taskData: TaskUpdate) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  toggleTaskCompletion: (id: string) => Promise<void>;
  refreshTasks: () => Promise<void>;
}

export const useTaskManager = (): UseTaskManagerReturn => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const refreshTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const tasksData = await apiGetTasks();
      setTasks(tasksData);
    } catch (err) {
      setError('Failed to load tasks');
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshTasks();
  }, []);

  const createTask = async (taskData: TaskCreate) => {
    try {
      setError(null);
      const newTask = await apiCreateTask(taskData);
      setTasks(prev => [newTask, ...prev]);
    } catch (err) {
      setError('Failed to create task');
      console.error('Error creating task:', err);
    }
  };

  const updateTask = async (id: string, taskData: TaskUpdate) => {
    try {
      setError(null);
      const updatedTask = await apiUpdateTask(id, taskData);
      setTasks(prev => prev.map(task => task.id === id ? updatedTask : task));
    } catch (err) {
      setError('Failed to update task');
      console.error('Error updating task:', err);
    }
  };

  const deleteTask = async (id: string) => {
    try {
      setError(null);
      await apiDeleteTask(id);
      setTasks(prev => prev.filter(task => task.id !== id));
    } catch (err) {
      setError('Failed to delete task');
      console.error('Error deleting task:', err);
    }
  };

  const toggleTaskCompletion = async (id: string) => {
    try {
      setError(null);
      const updatedTask = await apiToggleTaskCompletion(id);
      setTasks(prev => prev.map(task => task.id === id ? updatedTask : task));
    } catch (err) {
      setError('Failed to toggle task completion');
      console.error('Error toggling task completion:', err);
    }
  };

  return {
    tasks,
    loading,
    error,
    createTask,
    updateTask,
    deleteTask,
    toggleTaskCompletion,
    refreshTasks
  };
};