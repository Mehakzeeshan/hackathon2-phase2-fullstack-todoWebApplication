import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useTodos } from '@/hooks/useTodos';

const CreateTodoForm = () => {
  const [title, setTitle] = useState('');
  const [error, setError] = useState<string | null>(null);
  const { createTodo, isCreating } = useTodos();

  const validateTitle = (title: string): string | null => {
    if (title.trim().length < 1) {
      return 'Title is required';
    }
    if (title.trim().length > 255) {
      return 'Title must be 255 characters or less';
    }
    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationError = validateTitle(title);
    if (validationError) {
      setError(validationError);
      return;
    }
    
    setError(null);
    createTodo({ title: title.trim() });
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row">
        <div className="flex-grow">
          <label htmlFor="todo-title" className="mb-2 block text-sm font-medium text-gray-700">
            New Task
          </label>
          <Input
            id="todo-title"
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              // Clear error when user starts typing
              if (error) setError(null);
            }}
            placeholder="Enter a new task..."
            className={`w-full ${error ? 'border-red-500' : ''}`}
            disabled={isCreating}
          />
          {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
        <div className="flex items-end">
          <Button type="submit" disabled={!title.trim() || isCreating}>
            {isCreating ? 'Adding...' : 'Add Task'}
          </Button>
        </div>
      </div>
    </form>
  );
};

export default CreateTodoForm;