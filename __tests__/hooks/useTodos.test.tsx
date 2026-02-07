// __tests__/hooks/useTodos.test.tsx
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useTodos } from '@/hooks/useTodos';
import { todosService } from '@/services/todos/todos-service';

// Mock the todosService
jest.mock('@/services/todos/todos-service');

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false, // Disable retries for tests
    },
  },
});

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
);

describe('useTodos', () => {
  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks();
    
    // Set up default mock implementations
    (todosService.getAllTasks as jest.MockedFunction<any>).mockResolvedValue({
      success: true,
      data: [],
    });
  });

  afterEach(() => {
    queryClient.clear();
  });

  it('should return initial state', async () => {
    const { result } = renderHook(() => useTodos(), { wrapper });

    expect(result.current.tasks).toEqual([]);
    expect(result.current.isLoading).toBe(true);
    expect(result.current.isError).toBe(false);
  });

  it('should fetch tasks successfully', async () => {
    const mockTasks = [
      {
        id: '1',
        title: 'Test task',
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
        userId: 'user-1',
      },
    ];

    (todosService.getAllTasks as jest.MockedFunction<any>).mockResolvedValue({
      success: true,
      data: mockTasks,
    });

    const { result } = renderHook(() => useTodos(), { wrapper });

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.tasks).toEqual(mockTasks);
    expect(result.current.isError).toBe(false);
  });

  it('should handle error when fetching tasks', async () => {
    (todosService.getAllTasks as jest.MockedFunction<any>).mockResolvedValue({
      success: false,
      error: 'Failed to fetch tasks',
    });

    const { result } = renderHook(() => useTodos(), { wrapper });

    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.tasks).toEqual([]);
  });

  it('should filter tasks correctly', async () => {
    const mockTasks = [
      {
        id: '1',
        title: 'Active task',
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
        userId: 'user-1',
      },
      {
        id: '2',
        title: 'Completed task',
        completed: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        userId: 'user-1',
      },
    ];

    (todosService.getAllTasks as jest.MockedFunction<any>).mockResolvedValue({
      success: true,
      data: mockTasks,
    });

    const { result } = renderHook(() => useTodos(), { wrapper });

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.getFilteredTasks('all')).toHaveLength(2);
    expect(result.current.getFilteredTasks('active')).toHaveLength(1);
    expect(result.current.getFilteredTasks('completed')).toHaveLength(1);
  });
});