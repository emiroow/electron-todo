import { Category, Stats, FilterType } from "../types";
import {
  LayoutDashboard,
  CircleDot,
  CheckCircle2,
  AlertTriangle,
  Flame,
  FolderPlus,
  Trash2,
  User,
  Briefcase,
  ShoppingCart,
  Heart,
  Folder,
  Star,
  BookOpen,
  Dumbbell,
  Music,
  Code,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  user: User,
  briefcase: Briefcase,
  cart: ShoppingCart,
  heart: Heart,
  folder: Folder,
  star: Star,
  book: BookOpen,
  dumbbell: Dumbbell,
  music: Music,
  code: Code,
};

interface SidebarProps {
  stats: Stats;
  categories: Category[];
  filter: FilterType;
  selectedCategory: string | null;
  onFilterChange: (f: FilterType) => void;
  onCategorySelect: (id: string | null) => void;
  onAddCategory: () => void;
  onDeleteCategory: (id: string) => void;
}

export default function Sidebar({
  stats,
  categories,
  filter,
  selectedCategory,
  onFilterChange,
  onCategorySelect,
  onAddCategory,
  onDeleteCategory,
}: SidebarProps) {
  const filters: {
    id: FilterType;
    label: string;
    icon: LucideIcon;
    count: number;
    color: string;
  }[] = [
    {
      id: "all",
      label: "All Tasks",
      icon: LayoutDashboard,
      count: stats.total,
      color: "text-indigo-400",
    },
    {
      id: "active",
      label: "Active",
      icon: CircleDot,
      count: stats.pending,
      color: "text-blue-400",
    },
    {
      id: "completed",
      label: "Completed",
      icon: CheckCircle2,
      count: stats.completed,
      color: "text-emerald-400",
    },
    {
      id: "overdue",
      label: "Overdue",
      icon: AlertTriangle,
      count: stats.overdue,
      color: "text-red-400",
    },
    {
      id: "high",
      label: "High Priority",
      icon: Flame,
      count: stats.highPriority,
      color: "text-orange-400",
    },
  ];

  return (
    <aside className="w-72 bg-slate-900/50 border-r border-slate-800/50 flex flex-col overflow-hidden shrink-0">
      {/* Logo area */}
      <div className="p-6 pb-4">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <CheckCircle2 size={22} className="text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold gradient-text">Todo App</h2>
            <p className="text-xs text-slate-500">Stay organized</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="px-3 mb-2">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 px-3 mb-2">
          Filters
        </p>
        <nav className="space-y-0.5">
          {filters.map((f) => {
            const Icon = f.icon;
            const isActive = filter === f.id && !selectedCategory;
            return (
              <button
                key={f.id}
                onClick={() => {
                  onFilterChange(f.id);
                  onCategorySelect(null);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 group
                  ${
                    isActive
                      ? "bg-indigo-500/15 text-indigo-300 border border-indigo-500/20"
                      : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border border-transparent"
                  }`}
              >
                <Icon
                  size={18}
                  className={isActive ? "text-indigo-400" : f.color}
                />
                <span className="flex-1 text-left font-medium">{f.label}</span>
                <span
                  className={`text-xs font-semibold px-2 py-0.5 rounded-full
                  ${isActive ? "bg-indigo-500/20 text-indigo-300" : "bg-slate-800/50 text-slate-500"}`}
                >
                  {f.count}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Divider */}
      <div className="mx-6 my-3 border-t border-slate-800/50" />

      {/* Categories */}
      <div className="px-3 flex-1 overflow-y-auto">
        <div className="flex items-center justify-between px-3 mb-2">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Categories
          </p>
          <button
            onClick={onAddCategory}
            className="p-1 rounded-lg text-slate-500 hover:text-indigo-400 hover:bg-slate-800/50 transition-colors"
          >
            <FolderPlus size={16} />
          </button>
        </div>
        <nav className="space-y-0.5">
          {categories.map((cat) => {
            const Icon = iconMap[cat.icon] || Folder;
            const isActive = selectedCategory === cat.id;
            return (
              <div key={cat.id} className="group relative">
                <button
                  onClick={() => {
                    onCategorySelect(isActive ? null : cat.id);
                    onFilterChange("all");
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200
                    ${
                      isActive
                        ? "bg-slate-800/80 text-white border border-slate-700/50"
                        : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border border-transparent"
                    }`}
                >
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${cat.color}20` }}
                  >
                    <Icon size={15} style={{ color: cat.color }} />
                  </div>
                  <span className="flex-1 text-left font-medium truncate">
                    {cat.name}
                  </span>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteCategory(cat.id);
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-lg opacity-0 group-hover:opacity-100 text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            );
          })}
        </nav>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-slate-800/50">
        <div className="glass-card p-3 text-center">
          <p className="text-xs text-slate-500">
            {stats.completed} of {stats.total} tasks completed
          </p>
          <div className="mt-2 h-1.5 bg-slate-700/50 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
              style={{
                width: `${stats.total > 0 ? (stats.completed / stats.total) * 100 : 0}%`,
              }}
            />
          </div>
        </div>
      </div>
    </aside>
  );
}
