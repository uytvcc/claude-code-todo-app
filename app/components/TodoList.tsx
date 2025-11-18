import { useState } from 'react';
import type { Todo } from '../lib/types';
import { TodoInput } from './TodoInput';
import { TodoItem } from './TodoItem';

const initialTodos: Todo[] = [
  { id: 1, title: '買い物に行く', completed: false },
  { id: 2, title: 'プロジェクトのレポートを書く', completed: true },
  { id: 3, title: '友達に電話する', completed: false },
];

export function TodoList() {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [nextId, setNextId] = useState(4);

  const handleAdd = (title: string) => {
    const newTodo: Todo = {
      id: nextId,
      title,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setNextId(nextId + 1);
  };

  const handleToggle = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDelete = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Todo リスト</h1>
      <TodoInput onAdd={handleAdd} />
      <div className="space-y-2">
        {todos.length === 0 ? (
          <p className="text-center text-gray-500 py-8">
            タスクがありません。新しいタスクを追加してください。
          </p>
        ) : (
          todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}
