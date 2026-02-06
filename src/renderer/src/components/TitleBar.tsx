import { Minus, Square, X } from "lucide-react";

export default function TitleBar() {
  const handleMinimize = () => window.electronAPI?.minimize();
  const handleMaximize = () => window.electronAPI?.maximize();
  const handleClose = () => window.electronAPI?.close();

  return (
    <div className="titlebar-drag h-10 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800/50 flex items-center justify-between px-4 select-none shrink-0">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
          <span className="text-[10px] font-bold text-white">T</span>
        </div>
        <span className="text-sm font-semibold text-slate-300">Todo App</span>
      </div>

      <div className="titlebar-no-drag flex items-center">
        <button
          onClick={handleMinimize}
          className="w-10 h-8 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700/50 rounded transition-colors"
        >
          <Minus size={14} />
        </button>
        <button
          onClick={handleMaximize}
          className="w-10 h-8 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700/50 rounded transition-colors"
        >
          <Square size={11} />
        </button>
        <button
          onClick={handleClose}
          className="w-10 h-8 flex items-center justify-center text-slate-400 hover:text-white hover:bg-red-500/80 rounded transition-colors"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
