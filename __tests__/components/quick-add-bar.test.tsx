// __tests__/components/quick-add-bar.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { QuickAddBar } from '@/components/todo/quick-add-bar';

describe('QuickAddBar', () => {
  it('renders correctly', () => {
    render(<QuickAddBar onAdd={jest.fn()} />);
    
    expect(screen.getByPlaceholderText('Add a new task...')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add task/i })).toBeInTheDocument();
  });

  it('allows typing in the input field', () => {
    render(<QuickAddBar onAdd={jest.fn()} />);
    
    const input = screen.getByPlaceholderText('Add a new task...');
    fireEvent.change(input, { target: { value: 'New task' } });
    
    expect(input).toHaveValue('New task');
  });

  it('calls onAdd when form is submitted with valid input', () => {
    const mockOnAdd = jest.fn();
    render(<QuickAddBar onAdd={mockOnAdd} />);
    
    const input = screen.getByPlaceholderText('Add a new task...');
    fireEvent.change(input, { target: { value: 'New task' } });
    
    const form = screen.getByRole('form');
    fireEvent.submit(form);
    
    expect(mockOnAdd).toHaveBeenCalledWith('New task');
  });

  it('does not call onAdd when form is submitted with empty input', () => {
    const mockOnAdd = jest.fn();
    render(<QuickAddBar onAdd={mockOnAdd} />);
    
    const input = screen.getByPlaceholderText('Add a new task...');
    fireEvent.change(input, { target: { value: '' } });
    
    const form = screen.getByRole('form');
    fireEvent.submit(form);
    
    expect(mockOnAdd).not.toHaveBeenCalled();
  });

  it('clears input after submission', () => {
    render(<QuickAddBar onAdd={jest.fn()} />);
    
    const input = screen.getByPlaceholderText('Add a new task...');
    fireEvent.change(input, { target: { value: 'New task' } });
    
    expect(input).toHaveValue('New task');
    
    const form = screen.getByRole('form');
    fireEvent.submit(form);
    
    expect(input).toHaveValue('');
  });
});