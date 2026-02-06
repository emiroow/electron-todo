import { useState } from "react";
import { Category } from "../types";
import { X, FolderPlus } from "lucide-react";

interface CategoryModalProps {
  onAdd: (data: Partial<Category>) => void;
  onClose: () => void;
}

const PRESET_COLORS = [
  "#6366f1",
  "#8b5cf6",
  "#a855f7",
  "#ec4899",
  "#ef4444",
  "#f97316",
  "#f59e0b",
  "#eab308",
  "#84cc16",
  "#22c55e",
  "#10b981",
  "#14b8a6",
  "#06b6d4",
  "#0ea5e9",
  "#3b82f6",
  "#64748b",
];

const PRESET_ICONS = [
  "folder",
  "user",
  "briefcase",
  "cart",
  "heart",
  "star",
  "book",
  "dumbbell",
  "music",
  "code",
];

export default function CategoryModal({ onAdd, onClose }: CategoryModalProps) {
  const [name, setName] = useState("");
  const [color, setColor] = useState("#6366f1");
  const [icon, setIcon] = useState("folder");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({ name: name.trim(), color, icon });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-fade-in">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative glass-card w-full max-w-md mx-4 p-0 animate-scale-in shadow-2xl shadow-indigo-500/10">
        {/* Header */}
        <div className="flex items-center justify-between p-6 pb-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
              <FolderPlus size={18} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">New Category</h2>
              <p className="text-sm text-slate-400">Organize your tasks</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-700/50 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Name */}
          <div>
            <label className="text-sm font-medium text-slate-300 mb-1.5 block">
              Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Category name"
              className="input-field"
              autoFocus
            />
          </div>

          {/* Color picker */}
          <div>
            <label className="text-sm font-medium text-slate-300 mb-2 block">
              Color
            </label>
            <div className="grid grid-cols-8 gap-2">
              {PRESET_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`w-8 h-8 rounded-lg transition-all duration-200 ${
                    color === c
                      ? "ring-2 ring-white ring-offset-2 ring-offset-slate-800 scale-110"
                      : "hover:scale-110"
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          {/* Icon picker */}
          <div>
            <label className="text-sm font-medium text-slate-300 mb-2 block">
              Icon
            </label>
            <div className="grid grid-cols-5 gap-2">
              {PRESET_ICONS.map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIcon(i)}
                  className={`py-2.5 rounded-xl text-xs font-medium capitalize border transition-all
                    ${
                      icon === i
                        ? "bg-indigo-500/20 text-indigo-300 border-indigo-500/40"
                        : "bg-slate-800/30 text-slate-400 border-slate-700/30 hover:bg-slate-700/50"
                    }`}
                >
                  {i}
                </button>
              ))}
            </div>
          </div>

          {/* Preview */}
          <div className="flex items-center gap-3 p-4 bg-slate-800/30 rounded-xl border border-slate-700/30">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold"
              style={{ backgroundColor: `${color}20`, color }}
            >
              {name ? name[0].toUpperCase() : "?"}
            </div>
            <div>
              <p className="text-sm font-medium text-white">
                {name || "Category Name"}
              </p>
              <p className="text-xs text-slate-500">Preview</p>
            </div>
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
              disabled={!name.trim()}
              className="btn-primary flex-1 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Create Category
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
