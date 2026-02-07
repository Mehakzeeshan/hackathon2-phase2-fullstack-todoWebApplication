// __tests__/components/todo-card.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { TodoCard } from '@/components/todo/todo-card';

const mockTask = {
  id: '1',
  title: 'Test task',
  completed: false,
  createdAt: new Date(),
  updatedAt: new Date(),
  userId: 'user-1'
};

describe('TodoCard', () => {
  it('renders task title correctly', () => {
    render(<TodoCard task={mockTask} onToggle={jest.fn()} onDelete={jest.fn()} />);
    
    expect(screen.getByText('Test task')).toBeInTheDocument();
  });

  it('shows completion status', () => {
    render(<TodoCard task={mockTask} onToggle={jest.fn()} onDelete={jest.fn()} />);
    
    const checkbox = screen.getByLabelText('Mark as complete');
    expect(checkbox).not.toBeChecked();
  });

  it('calls onToggle when checkbox is clicked', () => {
    const mockOnToggle = jest.fn();
    render(<TodoCard task={mockTask} onToggle={mockOnToggle} onDelete={jest.fn()} />);
    
    const checkbox = screen.getByLabelText('Mark as complete');
    fireEvent.click(checkbox);
    
    expect(mockOnToggle).toHaveBeenCalledWith(mockTask);
  });

  it('calls onDelete when delete button is clicked', () => {
    const mockOnDelete = jest.fn();
    render(<TodoCard task={mockTask} onToggle={jest.fn()} onDelete={mockOnDelete} />);
    
    const deleteButton = screen.getByLabelText('Delete task');
    fireEvent.click(deleteButton);
    
    expect(mockOnDelete).toHaveBeenCalledWith('1');
  });

  it('shows strikethrough for completed tasks', () => {
    const completedTask = { ...mockTask, completed: true };
    render(<TodoCard task={completedTask} onToggle={jest.fn()} onDelete={jest.fn()} />);
    
    const taskText = screen.getByText('Test task');
    expect(taskText).toHaveClass('line-through');
  });

  it('shows relative time', () => {
    render(<TodoCard task={mockTask} onToggle={jest.fn()} onDelete={jest.fn()} />);
    
    // Since the relative time is dynamic, we just check if it renders a time element
    const timeElement = screen.getByText(/ago|yesterday|just now/i);
    expect(timeElement).toBeInTheDocument();
  });
});