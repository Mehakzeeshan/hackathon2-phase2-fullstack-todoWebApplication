import React from 'react';
import { Todo } from '@/types/todo';
import TodoItem from './TodoItem';
import { useTodos } from '@/hooks/useTodos';
import TodoTableSkeleton from '@/components/skeletons/TodoTableSkeleton';

interface TodoTableProps {
  onToggleStatus: (id: string) => void;
  filter: 'all' | 'pending' | 'completed';
}

const TodoTable: React.FC<TodoTableProps> = ({ onToggleStatus, filter }) => {
  const { todos, isLoading, isError } = useTodos();

  if (isError) {
    return <div>Error loading todos</div>;
  }

  // Filter todos based on the selected filter
  const filteredTodos = todos.filter(todo => {
    if (filter === 'all') return true;
    if (filter === 'pending') return todo.status === 'pending';
    if (filter === 'completed') return todo.status === 'completed';
    return true;
  });

  return (
    <div className="rounded-lg border border-gray-200 shadow-sm overflow-x-auto">
      {/* Desktop Table */}
      <table className="hidden min-w-full divide-y divide-gray-200 md:table">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
              Title
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
              Status
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
              Created
            </th>
            <th scope="col" className="relative px-6 py-3">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {isLoading ? (
            <tr>
              <td colSpan={4}>
                <TodoTableSkeleton rowCount={5} />
              </td>
            </tr>
          ) : filteredTodos.length > 0 ? (
            filteredTodos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} onToggleStatus={onToggleStatus} />
            ))
          ) : (
            <tr>
              <td colSpan={4} className="whitespace-nowrap px-6 py-4 text-center text-sm text-gray-500">
                No todos found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Mobile Card View */}
      <div className="md:hidden">
        {isLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="animate-pulse rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                <div className="h-8 bg-gray-200 rounded w-24 ml-auto"></div>
              </div>
            ))}
          </div>
        ) : filteredTodos.length > 0 ? (
          filteredTodos.map((todo) => (
            <div key={todo.id} className="mb-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
              <div className="flex justify-between">
                <h3 className="font-medium text-gray-900">{todo.title}</h3>
                <span
                  className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                    todo.status === 'completed'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}
                >
                  {todo.status.charAt(0).toUpperCase() + todo.status.slice(1)}
                </span>
              </div>
              <p className="mt-2 text-sm text-gray-500">
                Created: {new Date(todo.createdAt).toLocaleDateString()}
              </p>
              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => onToggleStatus(todo.id)}
                  className={`inline-flex items-center rounded-md px-3 py-1.5 text-sm font-medium ${
                    todo.status === 'completed'
                      ? 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {todo.status === 'completed' ? 'Mark Pending' : 'Mark Complete'}
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-lg border border-gray-200 bg-white p-4 text-center text-sm text-gray-500">
            No todos found
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoTable;