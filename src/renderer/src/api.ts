import { Todo, Category, Stats } from "./types";

let BASE_URL = "http://127.0.0.1:3456";

export async function initApi(): Promise<void> {
  if (window.electronAPI) {
    try {
      const port = await window.electronAPI.getServerPort();
      BASE_URL = `http://127.0.0.1:${port}`;
    } catch {
      // fallback
    }
  }
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

// Todos
export const getTodos = () => request<Todo[]>("/api/todos");
export const createTodo = (data: Partial<Todo>) =>
  request<Todo>("/api/todos", { method: "POST", body: JSON.stringify(data) });
export const updateTodo = (id: string, data: Partial<Todo>) =>
  request<{ success: boolean }>(`/api/todos/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
export const toggleTodo = (id: string) =>
  request<{ success: boolean }>(`/api/todos/${id}/toggle`, { method: "PATCH" });
export const deleteTodo = (id: string) =>
  request<{ success: boolean }>(`/api/todos/${id}`, { method: "DELETE" });

// Categories
export const getCategories = () => request<Category[]>("/api/categories");
export const createCategory = (data: Partial<Category>) =>
  request<Category>("/api/categories", {
    method: "POST",
    body: JSON.stringify(data),
  });
export const updateCategory = (id: string, data: Partial<Category>) =>
  request<{ success: boolean }>(`/api/categories/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
export const deleteCategory = (id: string) =>
  request<{ success: boolean }>(`/api/categories/${id}`, { method: "DELETE" });

// Stats
export const getStats = () => request<Stats>("/api/stats");
