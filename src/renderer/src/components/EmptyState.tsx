import { FilterType } from "../types";
import { ClipboardList, Plus, Search, CheckCircle2 } from "lucide-react";

interface EmptyStateProps {
  filter: FilterType;
  onAdd: () => void;
}

const messages: Record<FilterType, { title: string; desc: string }> = {
  all: {
    title: "No tasks yet",
    desc: "Create your first task to get started!",
  },
  active: {
    title: "No active tasks",
    desc: "All tasks are completed. Great job!",
  },
  completed: {
    title: "No completed tasks",
    desc: "Start completing your tasks!",
  },
  overdue: {
    title: "No overdue tasks",
    desc: "You're on top of your deadlines!",
  },
  high: {
    title: "No high priority tasks",
    desc: "No urgent tasks at the moment.",
  },
};

export default function EmptyState({ filter, onAdd }: EmptyStateProps) {
  const msg = messages[filter];
  const isCompleted = filter === "completed";

  return (
    <div className="flex-1 flex items-center justify-center py-20">
      <div className="text-center max-w-sm">
        <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-indigo-500/20 to-purple-500/10 border border-indigo-500/20 flex items-center justify-center">
          {isCompleted ? (
            <CheckCircle2 size={36} className="text-indigo-400" />
          ) : filter === "active" ? (
            <CheckCircle2 size={36} className="text-emerald-400" />
          ) : (
            <ClipboardList size={36} className="text-indigo-400" />
          )}
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{msg.title}</h3>
        <p className="text-slate-400 mb-6">{msg.desc}</p>
        {filter === "all" && (
          <button
            onClick={onAdd}
            className="btn-primary inline-flex items-center gap-2"
          >
            <Plus size={18} />
            Create First Task
          </button>
        )}
      </div>
    </div>
  );
}
