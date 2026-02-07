'use client';

import React, { useState } from 'react';
import { useTodos } from '@/hooks/useTodos';
import TodoTable from './components/TodoTable';
import FilterBar from './components/FilterBar';
import CreateTodoForm from './components/CreateTodoForm';

const DashboardPage = () => {
  const { updateTodo, todos } = useTodos();
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  const handleToggleStatus = (id: string) => {
    // Find the current todo to determine its status
    const currentTodo = todos.find(todo => todo.id === id);
    if (currentTodo) {
      // Toggle the status
      const newStatus = currentTodo.status === 'pending' ? 'completed' : 'pending';
      updateTodo({ 
        id, 
        data: { status: newStatus }
      });
    }
  };

  // Calculate counts for the filter bar
  const totalCount = todos.length;
  const completedCount = todos.filter(todo => todo.status === 'completed').length;
  const pendingCount = todos.filter(todo => todo.status === 'pending').length;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Todo Dashboard</h1>
        <p className="mt-2 text-gray-600">Manage your tasks efficiently</p>
      </div>

      <CreateTodoForm />

      <FilterBar
        currentFilter={filter}
        onFilterChange={setFilter}
        totalCount={totalCount}
        completedCount={completedCount}
        pendingCount={pendingCount}
      />

      <TodoTable
        onToggleStatus={handleToggleStatus}
        filter={filter}
      />
    </div>
  );
};

export default DashboardPage;