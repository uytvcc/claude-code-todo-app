import type { Route } from "./+types/home";
import { TodoList } from "../components/TodoList";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Todo アプリ" },
    { name: "description", content: "シンプルなTodoリストアプリ" },
  ];
}

export default function Home() {
  return <TodoList />;
}
