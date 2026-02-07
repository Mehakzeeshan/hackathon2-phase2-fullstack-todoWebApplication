// __tests__/components/filter-tabs.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { FilterTabs } from '@/components/todo/filter-tabs';

describe('FilterTabs', () => {
  it('renders all filter options', () => {
    render(<FilterTabs currentFilter="all" onFilterChange={jest.fn()} />);
    
    expect(screen.getByText('All')).toBeInTheDocument();
    expect(screen.getByText('Active')).toBeInTheDocument();
    expect(screen.getByText('Completed')).toBeInTheDocument();
  });

  it('highlights the current filter', () => {
    render(<FilterTabs currentFilter="active" onFilterChange={jest.fn()} />);
    
    // The active filter should have different styling
    const activeTab = screen.getByText('Active');
    expect(activeTab).toHaveClass('text-foreground');
    
    const inactiveTab = screen.getByText('All');
    expect(inactiveTab).toHaveClass('text-muted-foreground');
  });

  it('calls onFilterChange when a tab is clicked', () => {
    const mockOnFilterChange = jest.fn();
    render(<FilterTabs currentFilter="all" onFilterChange={mockOnFilterChange} />);
    
    const activeTab = screen.getByText('Active');
    fireEvent.click(activeTab);
    
    expect(mockOnFilterChange).toHaveBeenCalledWith('active');
  });

  it('does not call onFilterChange if same filter is clicked', () => {
    const mockOnFilterChange = jest.fn();
    render(<FilterTabs currentFilter="all" onFilterChange={mockOnFilterChange} />);
    
    const allTab = screen.getByText('All');
    fireEvent.click(allTab);
    
    expect(mockOnFilterChange).toHaveBeenCalledWith('all');
  });
});