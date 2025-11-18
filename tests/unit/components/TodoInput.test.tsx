import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TodoInput } from '../../../app/components/TodoInput';

describe('TodoInput', () => {
  it('should render input field and button', () => {
    const mockOnAdd = vi.fn();
    render(<TodoInput onAdd={mockOnAdd} />);

    expect(screen.getByPlaceholderText('新しいタスクを追加...')).toBeInTheDocument();
    expect(screen.getByText('追加')).toBeInTheDocument();
  });

  it('should call onAdd with trimmed input value when form is submitted', () => {
    const mockOnAdd = vi.fn();
    render(<TodoInput onAdd={mockOnAdd} />);

    const input = screen.getByPlaceholderText('新しいタスクを追加...');
    const button = screen.getByText('追加');

    fireEvent.change(input, { target: { value: '  新しいタスク  ' } });
    fireEvent.click(button);

    expect(mockOnAdd).toHaveBeenCalledWith('新しいタスク');
  });

  it('should clear input after submission', () => {
    const mockOnAdd = vi.fn();
    render(<TodoInput onAdd={mockOnAdd} />);

    const input = screen.getByPlaceholderText(
      '新しいタスクを追加...'
    ) as HTMLInputElement;

    fireEvent.change(input, { target: { value: '新しいタスク' } });
    fireEvent.click(screen.getByText('追加'));

    expect(input.value).toBe('');
  });

  it('should not call onAdd when input is empty or whitespace only', () => {
    const mockOnAdd = vi.fn();
    render(<TodoInput onAdd={mockOnAdd} />);

    const button = screen.getByText('追加');

    // Empty input
    fireEvent.click(button);
    expect(mockOnAdd).not.toHaveBeenCalled();

    // Whitespace only
    const input = screen.getByPlaceholderText('新しいタスクを追加...');
    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.click(button);
    expect(mockOnAdd).not.toHaveBeenCalled();
  });
});
