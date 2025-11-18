import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TodoItem } from '../../../app/components/TodoItem';
import type { Todo } from '../../../app/lib/types';

describe('TodoItem', () => {
  const mockTodo: Todo = {
    id: 1,
    title: 'テストタスク',
    completed: false,
  };

  it('should render todo item with title', () => {
    const mockOnToggle = vi.fn();
    const mockOnDelete = vi.fn();

    render(
      <TodoItem todo={mockTodo} onToggle={mockOnToggle} onDelete={mockOnDelete} />
    );

    expect(screen.getByText('テストタスク')).toBeInTheDocument();
  });

  it('should call onToggle when checkbox is clicked', () => {
    const mockOnToggle = vi.fn();
    const mockOnDelete = vi.fn();

    render(
      <TodoItem todo={mockTodo} onToggle={mockOnToggle} onDelete={mockOnDelete} />
    );

    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);

    expect(mockOnToggle).toHaveBeenCalledWith(1);
  });

  it('should apply line-through style when todo is completed', () => {
    const completedTodo: Todo = { ...mockTodo, completed: true };
    const mockOnToggle = vi.fn();
    const mockOnDelete = vi.fn();

    render(
      <TodoItem
        todo={completedTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
      />
    );

    const title = screen.getByText('テストタスク');
    expect(title).toHaveClass('line-through');
  });

  it('should show delete button on hover and call onDelete when clicked', () => {
    const mockOnToggle = vi.fn();
    const mockOnDelete = vi.fn();

    render(
      <TodoItem todo={mockTodo} onToggle={mockOnToggle} onDelete={mockOnDelete} />
    );

    const container = screen.getByText('テストタスク').closest('div');
    if (!container) throw new Error('Container not found');

    // Simulate hover
    fireEvent.mouseEnter(container);

    const deleteButton = screen.getByText('削除');
    expect(deleteButton).toBeInTheDocument();

    fireEvent.click(deleteButton);
    expect(mockOnDelete).toHaveBeenCalledWith(1);
  });
});
