"use client";

import { useEffect, useState, FormEvent } from "react";

const API_BASE = "http://127.0.0.1:8001/api/v1/todos";

type Todo = {
  id: number;
  title: string;
  description: string | null;
  is_completed: boolean;
  created_at: string;
  updated_at: string | null;
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  async function fetchTodos() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(API_BASE);
      if (!res.ok) throw new Error("Failed to fetch todos");
      const data = await res.json();
      setTodos(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  async function addTodo(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(API_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      });
      if (!res.ok) throw new Error("Failed to create todo");
      const created = await res.json();
      setTodos([created, ...todos]);
      setTitle("");
      setDescription("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  async function toggleTodo(todo: Todo) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/${todo.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_completed: !todo.is_completed }),
      });
      if (!res.ok) throw new Error("Failed to update todo");
      const updated = await res.json();
      setTodos(todos.map((t) => (t.id === todo.id ? updated : t)));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  async function deleteTodo(id: number) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete todo");
      setTodos(todos.filter((t) => t.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-zinc-50 font-sans px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Todo Management</h1>
        {error && (
          <div className="mb-4 p-3 rounded bg-red-100 text-red-700 text-sm">{error}</div>
        )}
        <form onSubmit={addTodo} className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end">
          <input
            className="flex-1 px-3 py-2 border border-zinc-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Todo title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={loading}
          />
          <input
            className="flex-1 px-3 py-2 border border-zinc-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={loading}
          />
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 transition-colors"
            disabled={loading || !title.trim()}
          >
            {loading ? "Adding..." : "Add"}
          </button>
        </form>
        <ul className="space-y-3">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between px-4 py-3 bg-white border border-zinc-200 rounded shadow-sm"
            >
              <div className="flex items-center gap-3 flex-1">
                <input
                  type="checkbox"
                  checked={todo.is_completed}
                  onChange={() => toggleTodo(todo)}
                  disabled={loading}
                />
                <span
                  className={`text-zinc-900 ${todo.is_completed ? "line-through text-zinc-400" : ""}`}
                >
                  {todo.title}
                </span>
                {todo.description && (
                  <span className="text-xs text-zinc-500 ml-2">({todo.description})</span>
                )}
              </div>
              <button
                onClick={() => deleteTodo(todo.id)}
                disabled={loading}
                className="px-3 py-1.5 text-red-600 hover:bg-red-50 rounded disabled:opacity-50"
              >
                Delete
              </button>
            </li>
          ))}
          {todos.length === 0 && !loading && (
            <li className="px-4 py-3 text-center text-zinc-500">No todos yet. Add one above!</li>
          )}
        </ul>
        {loading && todos.length === 0 && <p className="text-center text-zinc-500">Loading...</p>}
      </div>
    </div>
  );
}
