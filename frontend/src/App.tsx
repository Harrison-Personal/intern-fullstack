import { useEffect, useState } from "react";
import {
  type Todo,
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from "./api";

export default function App() {
  // "state" is data React re-renders the UI around when it changes.
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTitle, setNewTitle] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // useEffect with an empty [] dependency array runs once, when the component
  // first appears — a good place to load initial data from the backend.
  useEffect(() => {
    getTodos()
      .then(setTodos)
      .catch((e) => setError(String(e)))
      .finally(() => setLoading(false));
  }, []);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    const title = newTitle.trim();
    if (!title) return;
    try {
      const created = await createTodo(title);
      setTodos((prev) => [...prev, created]); // add to the list
      setNewTitle("");
    } catch (err) {
      setError(String(err));
    }
  }

  async function handleToggle(todo: Todo) {
    try {
      const updated = await updateTodo({ ...todo, isDone: !todo.isDone });
      setTodos((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    } catch (err) {
      setError(String(err));
    }
  }

  async function handleDelete(id: number) {
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(String(err));
    }
  }

  return (
    <main className="container">
      <h1>Todos</h1>
      <p className="subtitle">
        React + Vite frontend talking to a C# / .NET backend.
      </p>

      {error && (
        <p className="error">
          {error}
          <br />
          Is the backend running on <code>http://localhost:5081</code>?
        </p>
      )}

      <form onSubmit={handleAdd} className="add-form">
        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="What needs doing?"
          aria-label="New todo title"
        />
        <button type="submit">Add</button>
      </form>

      {loading ? (
        <p>Loading…</p>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className={todo.isDone ? "done" : ""}>
              <label>
                <input
                  type="checkbox"
                  checked={todo.isDone}
                  onChange={() => handleToggle(todo)}
                />
                <span>{todo.title}</span>
              </label>
              <button
                className="delete"
                onClick={() => handleDelete(todo.id)}
                aria-label={`Delete ${todo.title}`}
              >
                ✕
              </button>
            </li>
          ))}
          {todos.length === 0 && <li className="empty">No todos yet.</li>}
        </ul>
      )}
    </main>
  );
}
