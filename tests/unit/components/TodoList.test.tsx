import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TodoList } from '../../../app/components/TodoList';

describe('TodoList', () => {
  it('should render todo list with title', () => {
    render(<TodoList />);
    expect(screen.getByText('Todo リスト')).toBeInTheDocument();
  });

  it('should render initial todos', () => {
    render(<TodoList />);

    expect(screen.getByText('買い物に行く')).toBeInTheDocument();
    expect(screen.getByText('プロジェクトのレポートを書く')).toBeInTheDocument();
    expect(screen.getByText('友達に電話する')).toBeInTheDocument();
  });

  it('should add a new todo when input is submitted', () => {
    render(<TodoList />);

    const input = screen.getByPlaceholderText('新しいタスクを追加...');
    const button = screen.getByText('追加');

    fireEvent.change(input, { target: { value: '新しいタスク' } });
    fireEvent.click(button);

    expect(screen.getByText('新しいタスク')).toBeInTheDocument();
  });

  it('should toggle todo completion status', () => {
    render(<TodoList />);

    const checkboxes = screen.getAllByRole('checkbox');
    const firstCheckbox = checkboxes[0];

    expect(firstCheckbox).not.toBeChecked();
    fireEvent.click(firstCheckbox);
    expect(firstCheckbox).toBeChecked();
  });

  it('should delete a todo when delete button is clicked', () => {
    render(<TodoList />);

    const firstTodo = screen.getByText('買い物に行く').closest('div');
    if (!firstTodo) throw new Error('Todo not found');

    // Hover to show delete button
    fireEvent.mouseEnter(firstTodo);

    const deleteButton = screen.getByLabelText('削除');
    fireEvent.click(deleteButton);

    expect(screen.queryByText('買い物に行く')).not.toBeInTheDocument();
  });

  it('should show empty message when all todos are deleted', () => {
    render(<TodoList />);

    // Delete all todos
    const todos = ['買い物に行く', 'プロジェクトのレポートを書く', '友達に電話する'];

    todos.forEach((todoText) => {
      const todoElement = screen.getByText(todoText).closest('div');
      if (!todoElement) throw new Error('Todo not found');

      fireEvent.mouseEnter(todoElement);
      const deleteButton = screen.getByLabelText('削除');
      fireEvent.click(deleteButton);
    });

    expect(
      screen.getByText('タスクがありません。新しいタスクを追加してください。')
    ).toBeInTheDocument();
  });
});
