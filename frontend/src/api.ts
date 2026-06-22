// This file is the "API client" — the single place that knows how to talk to
// the backend. The UI components import these functions instead of calling
// fetch() directly, which keeps networking logic out of the components.

// The backend's base URL. In a real app this comes from an environment
// variable; hard-coding it is fine while learning.
const API_BASE = "http://localhost:5081/api";

// This TypeScript type mirrors the C# Todo model on the backend. Keeping the
// two in sync is part of fullstack work.
export interface Todo {
  id: number;
  title: string;
  isDone: boolean;
}

// A small helper that throws if the response isn't OK, then parses JSON.
async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  }
  // 204 No Content (e.g. after DELETE) has no body to parse.
  return res.status === 204 ? (undefined as T) : await res.json();
}

export function getTodos(): Promise<Todo[]> {
  return fetch(`${API_BASE}/todos`).then((r) => handle<Todo[]>(r));
}

export function createTodo(title: string): Promise<Todo> {
  return fetch(`${API_BASE}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  }).then((r) => handle<Todo>(r));
}

export function updateTodo(todo: Todo): Promise<Todo> {
  return fetch(`${API_BASE}/todos/${todo.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: todo.title, isDone: todo.isDone }),
  }).then((r) => handle<Todo>(r));
}

export function deleteTodo(id: number): Promise<void> {
  return fetch(`${API_BASE}/todos/${id}`, { method: "DELETE" }).then((r) =>
    handle<void>(r)
  );
}
