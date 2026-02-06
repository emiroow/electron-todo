import { useState, useEffect, useCallback } from "react";
import { Todo, Category, Stats, FilterType } from "./types";
import * as api from "./api";
import TitleBar from "./components/TitleBar";

import { Plus } from "lucide-react";
import Sidebar from "./components/Sidebar";
import StatsPanel from "./components/StatsPanel";
import EmptyState from "./components/EmptyState";
import TodoList from "./components/TodoList";
import AddTodoModal from "./components/AddTodoModal";
import EditTodoModal from "./components/EditTodoModal";
import CategoryModal from "./components/CategoryModal";

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [stats, setStats] = useState<Stats>({
    total: 0,
    completed: 0,
    pending: 0,
    overdue: 0,
    highPriority: 0,
  });
  const [filter, setFilter] = useState<FilterType>("all");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const [todosData, catsData, statsData] = await Promise.all([
        api.getTodos(),
        api.getCategories(),
        api.getStats(),
      ]);
      setTodos(todosData);
      setCategories(catsData);
      setStats(statsData);
    } catch (err) {
      console.error("Failed to fetch data:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    api.initApi().then(fetchData);
  }, [fetchData]);

  const handleAddTodo = async (data: Partial<Todo>) => {
    await api.createTodo(data);
    fetchData();
    setShowAddModal(false);
  };

  const handleUpdateTodo = async (id: string, data: Partial<Todo>) => {
    await api.updateTodo(id, data);
    fetchData();
    setEditingTodo(null);
  };

  const handleToggleTodo = async (id: string) => {
    await api.toggleTodo(id);
    fetchData();
  };

  const handleDeleteTodo = async (id: string) => {
    await api.deleteTodo(id);
    fetchData();
  };

  const handleAddCategory = async (data: Partial<Category>) => {
    await api.createCategory(data);
    fetchData();
  };

  const handleDeleteCategory = async (id: string) => {
    await api.deleteCategory(id);
    if (selectedCategory === id) setSelectedCategory(null);
    fetchData();
  };

  // Filter todos
  const filteredTodos = todos.filter((todo) => {
    // search
    if (
      searchQuery &&
      !todo.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !todo.description.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    // category
    if (selectedCategory && todo.category_id !== selectedCategory) return false;
    // filter
    switch (filter) {
      case "active":
        return todo.completed === 0;
      case "completed":
        return todo.completed === 1;
      case "overdue":
        return (
          todo.completed === 0 &&
          todo.due_date != null &&
          new Date(todo.due_date) < new Date()
        );
      case "high":
        return todo.completed === 0 && todo.priority === "high";
      default:
        return true;
    }
  });

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-950">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
          <p className="text-slate-400 animate-pulse">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-slate-950 overflow-hidden">
      <TitleBar />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          stats={stats}
          categories={categories}
          filter={filter}
          selectedCategory={selectedCategory}
          onFilterChange={setFilter}
          onCategorySelect={setSelectedCategory}
          onAddCategory={() => setShowCategoryModal(true)}
          onDeleteCategory={handleDeleteCategory}
        />

        {/* Main content */}
        <main className="flex-1 flex flex-col overflow-hidden">
          {/* Header bar */}
          <div className="px-8 py-5 border-b border-slate-800/50 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">
                {filter === "all" && !selectedCategory && "All Tasks"}
                {filter === "active" && "Active Tasks"}
                {filter === "completed" && "Completed Tasks"}
                {filter === "overdue" && "Overdue Tasks"}
                {filter === "high" && "High Priority"}
                {selectedCategory &&
                  categories.find((c) => c.id === selectedCategory)?.name}
              </h1>
              <p className="text-sm text-slate-400 mt-1">
                {filteredTodos.length} task
                {filteredTodos.length !== 1 ? "s" : ""}
              </p>
            </div>

            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-field w-64 pl-10 py-2.5 text-sm"
                />
                <svg
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>

              {/* Add button */}
              <button
                onClick={() => setShowAddModal(true)}
                className="btn-primary flex items-center gap-2"
              >
                <Plus size={18} />
                <span>New Task</span>
              </button>
            </div>
          </div>

          {/* Stats cards */}
          <StatsPanel stats={stats} />

          {/* Todo list */}
          <div className="flex-1 overflow-y-auto px-8 py-4">
            {filteredTodos.length === 0 ? (
              <EmptyState filter={filter} onAdd={() => setShowAddModal(true)} />
            ) : (
              <TodoList
                todos={filteredTodos}
                onToggle={handleToggleTodo}
                onEdit={setEditingTodo}
                onDelete={handleDeleteTodo}
              />
            )}
          </div>
        </main>
      </div>

      {/* Modals */}
      {showAddModal && (
        <AddTodoModal
          categories={categories}
          onAdd={handleAddTodo}
          onClose={() => setShowAddModal(false)}
        />
      )}
      {editingTodo && (
        <EditTodoModal
          todo={editingTodo}
          categories={categories}
          onUpdate={handleUpdateTodo}
          onClose={() => setEditingTodo(null)}
        />
      )}
      {showCategoryModal && (
        <CategoryModal
          onAdd={handleAddCategory}
          onClose={() => setShowCategoryModal(false)}
        />
      )}
    </div>
  );
}
