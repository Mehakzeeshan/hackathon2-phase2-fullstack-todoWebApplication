import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { 
  fetchTodos, 
  createTodo, 
  updateTodo, 
  deleteTodo, 
  Todo as TodoType, 
  TodoRequest 
} from '@/services/todoService';

// Custom hook for managing todos
export const useTodos = () => {
  const queryClient = useQueryClient();

  // Query to fetch all todos
  const todosQuery = useQuery({
    queryKey: ['todos'],
    queryFn: () => fetchTodos(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  // Mutation to create a new todo
  const createTodoMutation = useMutation({
    mutationFn: (todoData: TodoRequest) => createTodo(todoData),
    onSuccess: () => {
      // Invalidate and refetch todos after successful creation
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });

  // Mutation to update a todo
  const updateTodoMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<TodoRequest> }) => 
      updateTodo(id, data),
    onMutate: async ({ id, data }) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['todos'] });

      // Snapshot previous value
      const previousTodos = queryClient.getQueryData(['todos']);

      // Optimistically update
      queryClient.setQueryData(['todos'], (old: any) => {
        if (!old) return old;
        
        return {
          ...old,
          todos: old.todos.map((todo: TodoType) =>
            todo.id === id ? { ...todo, ...data, updatedAt: new Date() } : todo
          ),
        };
      });

      // Return context object with snapshotted value
      return { previousTodos };
    },
    onError: (err, { id, data }, context) => {
      // Rollback on error
      if (context?.previousTodos) {
        queryClient.setQueryData(['todos'], context.previousTodos);
      }
    },
    onSettled: () => {
      // Always refetch after error or success
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });

  // Mutation to delete a todo
  const deleteTodoMutation = useMutation({
    mutationFn: (id: string) => deleteTodo(id),
    onSuccess: () => {
      // Invalidate and refetch todos after successful deletion
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });

  return {
    todos: todosQuery.data?.todos || [],
    isLoading: todosQuery.isLoading,
    isError: todosQuery.isError,
    error: todosQuery.error,
    createTodo: createTodoMutation.mutate,
    updateTodo: updateTodoMutation.mutate,
    deleteTodo: deleteTodoMutation.mutate,
    isCreating: createTodoMutation.isPending,
    isUpdating: updateTodoMutation.isPending,
    isDeleting: deleteTodoMutation.isPending,
  };
};