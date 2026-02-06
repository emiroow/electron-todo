import { Todo } from "../types";
import { Check, Pencil, Trash2, Calendar, Flag, Clock } from "lucide-react";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  const now = new Date();
  const diff = d.getTime() - now.getTime();
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

  if (days < 0)
    return `${Math.abs(days)} day${Math.abs(days) > 1 ? "s" : ""} overdue`;
  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function isOverdue(dateStr: string | null): boolean {
  if (!dateStr) return false;
  return new Date(dateStr) < new Date();
}

const priorityConfig = {
  high: {
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/30",
    label: "High",
  },
  medium: {
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/30",
    label: "Medium",
  },
  low: {
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    label: "Low",
  },
};

export default function TodoItem({
  todo,
  onToggle,
  onEdit,
  onDelete,
}: TodoItemProps) {
  const completed = todo.completed === 1;
  const priority = priorityConfig[todo.priority] || priorityConfig.medium;
  const overdue = !completed && isOverdue(todo.due_date);
  const timeAgo = formatDate(todo.due_date);

  return (
    <div
      className={`glass-card-hover p-4 group transition-all duration-300
        ${completed ? "opacity-60" : ""}
        ${overdue ? "border-red-500/20" : ""}
      `}
    >
      <div className="flex items-start gap-4">
        {/* Checkbox */}
        <button
          onClick={() => onToggle(todo.id)}
          className={`mt-0.5 w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-all duration-300
            ${
              completed
                ? "bg-gradient-to-br from-indigo-500 to-purple-600 border-transparent shadow-lg shadow-indigo-500/25"
                : "border-slate-600 hover:border-indigo-400 hover:bg-indigo-500/10"
            }
          `}
        >
          {completed && (
            <Check size={14} className="text-white" strokeWidth={3} />
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <h3
                className={`font-semibold text-[15px] leading-tight transition-all duration-300
                  ${completed ? "line-through text-slate-500" : "text-white"}
                `}
              >
                {todo.title}
              </h3>
              {todo.description && (
                <p
                  className={`text-sm mt-1 leading-relaxed ${completed ? "text-slate-600 line-through" : "text-slate-400"}`}
                >
                  {todo.description}
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
              <button
                onClick={() => onEdit(todo)}
                className="p-2 rounded-lg text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 transition-colors"
              >
                <Pencil size={14} />
              </button>
              <button
                onClick={() => onDelete(todo.id)}
                className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>

          {/* Meta info */}
          <div className="flex items-center gap-3 mt-3 flex-wrap">
            {/* Priority badge */}
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg border ${priority.bg} ${priority.color} ${priority.border}`}
            >
              <Flag size={11} />
              {priority.label}
            </span>

            {/* Category badge */}
            {todo.category_name && (
              <span
                className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg border"
                style={{
                  backgroundColor: `${todo.category_color}15`,
                  color: todo.category_color,
                  borderColor: `${todo.category_color}30`,
                }}
              >
                {todo.category_name}
              </span>
            )}

            {/* Due date */}
            {todo.due_date && (
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg border
                  ${
                    overdue
                      ? "bg-red-500/10 text-red-400 border-red-500/30"
                      : "bg-slate-700/30 text-slate-400 border-slate-700/30"
                  }`}
              >
                {overdue ? <Clock size={11} /> : <Calendar size={11} />}
                {timeAgo}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
