// __tests__/integration/todos-service.test.ts
import { todosService } from '@/services/todos/todos-service';
import { authService } from '@/services/auth/auth-service';

// Mock the auth service to return a valid token
jest.mock('@/services/auth/auth-service', () => ({
  authService: {
    getToken: jest.fn(() => 'mock-token'),
    getCurrentUser: jest.fn(() => ({ id: 'user-1', email: 'test@example.com', authenticated: true }))
  }
}));

describe('TodosService Integration', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
    
    // Mock the auth service to return a valid token
    (authService.getToken as jest.Mock).mockReturnValue('mock-token');
    (authService.getCurrentUser as jest.Mock).mockReturnValue({ id: 'user-1', email: 'test@example.com', authenticated: true });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should create, retrieve, update, and delete tasks', async () => {
    // Create a task
    const createResponse = await todosService.createTask({
      title: 'Test task',
      userId: 'user-1'
    });
    
    expect(createResponse.success).toBe(true);
    expect(createResponse.data).toBeDefined();
    expect(createResponse.data!.title).toBe('Test task');
    
    const taskId = createResponse.data!.id;
    
    // Retrieve the task
    const getResponse = await todosService.getTaskById(taskId);
    expect(getResponse.success).toBe(true);
    expect(getResponse.data).toBeDefined();
    expect(getResponse.data!.id).toBe(taskId);
    
    // Get all tasks
    const getAllResponse = await todosService.getAllTasks();
    expect(getAllResponse.success).toBe(true);
    expect(getAllResponse.data).toBeDefined();
    expect(getAllResponse.data!).toHaveLength(1);
    
    // Update the task
    const updateResponse = await todosService.updateTask({
      id: taskId,
      title: 'Updated task',
      completed: true
    });
    
    expect(updateResponse.success).toBe(true);
    expect(updateResponse.data).toBeDefined();
    expect(updateResponse.data!.title).toBe('Updated task');
    expect(updateResponse.data!.completed).toBe(true);
    
    // Toggle completion status
    const toggleResponse = await todosService.toggleTaskCompletion(taskId);
    expect(toggleResponse.success).toBe(true);
    expect(toggleResponse.data).toBeDefined();
    expect(toggleResponse.data!.completed).toBe(false); // Should be toggled back to false
    
    // Delete the task
    const deleteResponse = await todosService.deleteTask(taskId);
    expect(deleteResponse.success).toBe(true);
    
    // Verify the task is gone
    const getAllResponseAfterDelete = await todosService.getAllTasks();
    expect(getAllResponseAfterDelete.data).toHaveLength(0);
  });

  it('should handle errors when task does not exist', async () => {
    const response = await todosService.getTaskById('non-existent-id');
    expect(response.success).toBe(false);
    expect(response.error).toBe('Task not found');
  });

  it('should handle errors when deleting non-existent task', async () => {
    const response = await todosService.deleteTask('non-existent-id');
    expect(response.success).toBe(false);
    expect(response.error).toBe('Task not found');
  });
});