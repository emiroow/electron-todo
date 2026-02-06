import { useState } from "react";
import { Todo, Category } from "../types";
import { X, Pencil } from "lucide-react";

interface EditTodoModalProps {
  todo: Todo;
  categories: Category[];
  onUpdate: (id: string, data: Partial<Todo>) => void;
  onClose: () => void;
}

export default function EditTodoModal({
  todo,
  categories,
  onUpdate,
  onClose,
}: EditTodoModalProps) {
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description || "");
  const [priority, setPriority] = useState(todo.priority);
  const [dueDate, setDueDate] = useState(todo.due_date?.split("T")[0] || "");
  const [categoryId, setCategoryId] = useState(todo.category_id || "");
  const [completed, setCompleted] = useState(todo.completed === 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onUpdate(todo.id, {
      title: title.trim(),
      description: description.trim(),
      priority,
      due_date: dueDate || null,
      category_id: categoryId || null,
      completed: completed ? 1 : 0,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-fade-in">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative glass-card w-full max-w-lg mx-4 p-0 animate-scale-in shadow-2xl shadow-indigo-500/10">
        {/* Header */}
        <div className="flex items-center justify-between p-6 pb-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
              <Pencil size={18} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Edit Task</h2>
              <p className="text-sm text-slate-400">Update task details</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-700/50 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Title */}
          <div>
            <label className="text-sm font-medium text-slate-300 mb-1.5 block">
              Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input-field"
              autoFocus
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-sm font-medium text-slate-300 mb-1.5 block">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="input-field resize-none"
            />
          </div>

          {/* Priority & Category */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-300 mb-1.5 block">
                Priority
              </label>
              <div className="flex gap-2">
                {(["low", "medium", "high"] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPriority(p)}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-semibold capitalize border transition-all
                      ${
                        priority === p
                          ? p === "high"
                            ? "bg-red-500/20 text-red-400 border-red-500/40"
                            : p === "medium"
                              ? "bg-amber-500/20 text-amber-400 border-amber-500/40"
                              : "bg-emerald-500/20 text-emerald-400 border-emerald-500/40"
                          : "bg-slate-800/30 text-slate-400 border-slate-700/30 hover:bg-slate-700/50"
                      }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300 mb-1.5 block">
                Category
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="input-field py-2.5 text-sm"
              >
                <option value="">No category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Due Date */}
          <div>
            <label className="text-sm font-medium text-slate-300 mb-1.5 block">
              Due Date
            </label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="input-field text-sm"
            />
          </div>

          {/* Completed toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setCompleted(!completed)}
              className={`w-12 h-6 rounded-full transition-all duration-300 ${
                completed ? "bg-indigo-500" : "bg-slate-700"
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ${
                  completed ? "translate-x-6.5 ml-[2px]" : "translate-x-0.5"
                }`}
                style={{
                  transform: completed ? "translateX(26px)" : "translateX(2px)",
                }}
              />
            </button>
            <span className="text-sm font-medium text-slate-300">
              {completed ? "Completed" : "Not completed"}
            </span>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!title.trim()}
              className="btn-primary flex-1 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Update Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
