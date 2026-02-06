export interface Todo {
  id: string;
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  due_date: string | null;
  category_id: string | null;
  completed: number;
  created_at: string;
  updated_at: string;
  category_name?: string;
  category_color?: string;
  category_icon?: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  icon: string;
  created_at: string;
}

export interface Stats {
  total: number;
  completed: number;
  pending: number;
  overdue: number;
  highPriority: number;
}

export type FilterType = "all" | "active" | "completed" | "overdue" | "high";
export type SortType = "priority" | "date" | "name" | "due";
