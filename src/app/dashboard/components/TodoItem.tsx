import React, { memo } from 'react';
import { Todo } from '@/types/todo';
import { Button } from '@/components/ui/button';

interface TodoItemProps {
  todo: Todo;
  onToggleStatus: (id: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggleStatus }) => {
  const handleToggleStatus = () => {
    onToggleStatus(todo.id);
  };

  return (
    <tr className="hover:bg-gray-50" aria-label={`Todo item: ${todo.title}`}>
      <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900" tabIndex={0}>
        <span aria-label={`Title: ${todo.title}`}>{todo.title}</span>
      </td>
      <td className="whitespace-nowrap px-6 py-4 text-sm" tabIndex={0}>
        <span
          className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
            todo.status === 'completed'
              ? 'bg-green-100 text-green-800'
              : 'bg-yellow-100 text-yellow-800'
          }`}
          aria-label={`Status: ${todo.status}`}
        >
          {todo.status.charAt(0).toUpperCase() + todo.status.slice(1)}
        </span>
      </td>
      <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500" tabIndex={0}>
        <span aria-label={`Created: ${new Date(todo.createdAt).toLocaleDateString()}`}>
          {new Date(todo.createdAt).toLocaleDateString()}
        </span>
      </td>
      <td className="whitespace-nowrap px-6 py-4 text-right text-sm font-medium">
        <Button
          onClick={handleToggleStatus}
          variant={todo.status === 'completed' ? 'secondary' : 'default'}
          size="sm"
          aria-label={todo.status === 'completed' ? 'Mark task as pending' : 'Mark task as complete'}
        >
          {todo.status === 'completed' ? 'Mark Pending' : 'Mark Complete'}
        </Button>
      </td>
    </tr>
  );
};

export default memo(TodoItem);