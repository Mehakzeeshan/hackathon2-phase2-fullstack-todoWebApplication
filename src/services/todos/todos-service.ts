// src/services/todos/todos-service.ts
import { Task, CreateTaskRequest, UpdateTaskRequest, ApiResponse } from "@/types";
import { CONFIG } from "@/lib/constants";
import { authService } from "../auth/auth-service";

class TodosService {
  private static instance: TodosService;
  
  private constructor() {}
  
  public static getInstance(): TodosService {
    if (!TodosService.instance) {
      TodosService.instance = new TodosService();
    }
    return TodosService.instance;
  }
  
  // Check if we're in a browser environment
  private isBrowser(): boolean {
    return typeof window !== 'undefined';
  }
  
  // Get all tasks for the current user
  async getAllTasks(): Promise<ApiResponse<Task[]>> {
    try {
      // In a real implementation, this would be an API call
      // For now, we'll simulate by returning tasks from localStorage
      const token = authService.getToken();
      if (!token) {
        return { success: false, error: "Not authenticated" };
      }
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Get tasks from localStorage if in browser
      let tasks: Task[] = [];
      if (this.isBrowser()) {
        const tasksString = localStorage.getItem('tasks') || '[]';
        
        try {
          tasks = JSON.parse(tasksString);
        } catch (error) {
          console.error('Failed to parse tasks from localStorage:', error);
          return { success: false, error: "Failed to retrieve tasks" };
        }
      }
      
      // Filter tasks for current user
      const currentUser = authService.getCurrentUser();
      if (!currentUser) {
        return { success: false, error: "No authenticated user" };
      }
      
      const userTasks = tasks.filter(task => task.userId === currentUser.id);
      
      return { success: true, data: userTasks };
    } catch (error) {
      console.error('Error getting tasks:', error);
      return { success: false, error: "Failed to retrieve tasks" };
    }
  }
  
  // Get a specific task by ID
  async getTaskById(id: string): Promise<ApiResponse<Task>> {
    try {
      const token = authService.getToken();
      if (!token) {
        return { success: false, error: "Not authenticated" };
      }
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 200));
      
      // Get tasks from localStorage if in browser
      let tasks: Task[] = [];
      if (this.isBrowser()) {
        const tasksString = localStorage.getItem('tasks') || '[]';
        
        try {
          tasks = JSON.parse(tasksString);
        } catch (error) {
          console.error('Failed to parse tasks from localStorage:', error);
          return { success: false, error: "Failed to retrieve task" };
        }
      }
      
      const task = tasks.find(t => t.id === id);
      
      if (!task) {
        return { success: false, error: "Task not found" };
      }
      
      return { success: true, data: task };
    } catch (error) {
      console.error('Error getting task by ID:', error);
      return { success: false, error: "Failed to retrieve task" };
    }
  }
  
  // Create a new task
  async createTask(request: CreateTaskRequest): Promise<ApiResponse<Task>> {
    try {
      const token = authService.getToken();
      if (!token) {
        return { success: false, error: "Not authenticated" };
      }
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Create new task object
      const newTask: Task = {
        id: `task_${Date.now()}`, // Generate a unique ID
        title: request.title,
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
        userId: request.userId
      };
      
      // Get existing tasks from localStorage if in browser
      let tasks: Task[] = [];
      if (this.isBrowser()) {
        const tasksString = localStorage.getItem('tasks') || '[]';
        
        try {
          tasks = JSON.parse(tasksString);
        } catch (error) {
          console.error('Failed to parse tasks from localStorage:', error);
          tasks = [];
        }
        
        // Add new task
        tasks.push(newTask);
        
        // Save back to localStorage
        localStorage.setItem('tasks', JSON.stringify(tasks));
      }
      
      return { success: true, data: newTask };
    } catch (error) {
      console.error('Error creating task:', error);
      return { success: false, error: "Failed to create task" };
    }
  }
  
  // Update an existing task
  async updateTask(request: UpdateTaskRequest): Promise<ApiResponse<Task>> {
    try {
      const token = authService.getToken();
      if (!token) {
        return { success: false, error: "Not authenticated" };
      }
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Get existing tasks from localStorage if in browser
      let tasks: Task[] = [];
      if (this.isBrowser()) {
        const tasksString = localStorage.getItem('tasks') || '[]';
        
        try {
          tasks = JSON.parse(tasksString);
        } catch (error) {
          console.error('Failed to parse tasks from localStorage:', error);
          return { success: false, error: "Failed to update task" };
        }
        
        // Find the task to update
        const taskIndex = tasks.findIndex(t => t.id === request.id);
        
        if (taskIndex === -1) {
          return { success: false, error: "Task not found" };
        }
        
        // Update the task
        const updatedTask = {
          ...tasks[taskIndex],
          ...request,
          updatedAt: new Date()
        };
        
        tasks[taskIndex] = updatedTask;
        
        // Save back to localStorage
        localStorage.setItem('tasks', JSON.stringify(tasks));
        
        return { success: true, data: updatedTask };
      } else {
        // If not in browser, return the request as is (for SSR purposes)
        return { success: true, data: { ...request, id: request.id, createdAt: new Date(), updatedAt: new Date() } as Task };
      }
    } catch (error) {
      console.error('Error updating task:', error);
      return { success: false, error: "Failed to update task" };
    }
  }
  
  // Delete a task
  async deleteTask(taskId: string): Promise<ApiResponse<boolean>> {
    try {
      const token = authService.getToken();
      if (!token) {
        return { success: false, error: "Not authenticated" };
      }
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Get existing tasks from localStorage if in browser
      if (this.isBrowser()) {
        const tasksString = localStorage.getItem('tasks') || '[]';
        let tasks: Task[] = [];
        
        try {
          tasks = JSON.parse(tasksString);
        } catch (error) {
          console.error('Failed to parse tasks from localStorage:', error);
          return { success: false, error: "Failed to delete task" };
        }
        
        // Filter out the task to delete
        const filteredTasks = tasks.filter(task => task.id !== taskId);
        
        // Check if task existed
        const taskExisted = tasks.length !== filteredTasks.length;
        
        if (!taskExisted) {
          return { success: false, error: "Task not found" };
        }
        
        // Save back to localStorage
        localStorage.setItem('tasks', JSON.stringify(filteredTasks));
        
        return { success: true, data: true };
      } else {
        // If not in browser, just return success (for SSR purposes)
        return { success: true, data: true };
      }
    } catch (error) {
      console.error('Error deleting task:', error);
      return { success: false, error: "Failed to delete task" };
    }
  }
  
  // Toggle task completion status
  async toggleTaskCompletion(taskId: string): Promise<ApiResponse<Task>> {
    try {
      const token = authService.getToken();
      if (!token) {
        return { success: false, error: "Not authenticated" };
      }
      
      if (this.isBrowser()) {
        // Get existing tasks from localStorage
        const tasksString = localStorage.getItem('tasks') || '[]';
        let tasks: Task[] = [];
        
        try {
          tasks = JSON.parse(tasksString);
        } catch (error) {
          console.error('Failed to parse tasks from localStorage:', error);
          return { success: false, error: "Failed to toggle task completion" };
        }
        
        // Find the task to update
        const taskIndex = tasks.findIndex(t => t.id === taskId);
        
        if (taskIndex === -1) {
          return { success: false, error: "Task not found" };
        }
        
        // Toggle completion status
        const updatedTask = {
          ...tasks[taskIndex],
          completed: !tasks[taskIndex].completed,
          updatedAt: new Date()
        };
        
        tasks[taskIndex] = updatedTask;
        
        // Save back to localStorage
        localStorage.setItem('tasks', JSON.stringify(tasks));
        
        return { success: true, data: updatedTask };
      } else {
        // If not in browser, return a mock response (for SSR purposes)
        return { success: true, data: { id: taskId, completed: false, title: '', createdAt: new Date(), updatedAt: new Date(), userId: '' } as Task };
      }
    } catch (error) {
      console.error('Error toggling task completion:', error);
      return { success: false, error: "Failed to toggle task completion" };
    }
  }
}

export const todosService = TodosService.getInstance();