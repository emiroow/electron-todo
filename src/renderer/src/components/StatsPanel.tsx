import { Stats } from "../types";
import { CheckCircle2, Clock, AlertTriangle, Flame } from "lucide-react";

interface StatsPanelProps {
  stats: Stats;
}

export default function StatsPanel({ stats }: StatsPanelProps) {
  const cards = [
    {
      label: "Completed",
      value: stats.completed,
      icon: CheckCircle2,
      color: "from-emerald-500/20 to-emerald-600/5",
      iconColor: "text-emerald-400",
      borderColor: "border-emerald-500/20",
    },
    {
      label: "Pending",
      value: stats.pending,
      icon: Clock,
      color: "from-blue-500/20 to-blue-600/5",
      iconColor: "text-blue-400",
      borderColor: "border-blue-500/20",
    },
    {
      label: "Overdue",
      value: stats.overdue,
      icon: AlertTriangle,
      color: "from-red-500/20 to-red-600/5",
      iconColor: "text-red-400",
      borderColor: "border-red-500/20",
    },
    {
      label: "High Priority",
      value: stats.highPriority,
      icon: Flame,
      color: "from-orange-500/20 to-orange-600/5",
      iconColor: "text-orange-400",
      borderColor: "border-orange-500/20",
    },
  ];

  return (
    <div className="px-8 py-4 grid grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className={`bg-gradient-to-br ${card.color} border ${card.borderColor} rounded-2xl p-4 backdrop-blur-xl`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-white">{card.value}</p>
                <p className="text-xs font-medium text-slate-400 mt-1">
                  {card.label}
                </p>
              </div>
              <div
                className={`w-10 h-10 rounded-xl bg-slate-800/50 flex items-center justify-center ${card.iconColor}`}
              >
                <Icon size={20} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
