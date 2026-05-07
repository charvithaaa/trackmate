export interface Habit {
  id: string;
  title: string;
  emoji: string;
  frequency: "daily" | "weekly";
  completedDates: string[];
  streak: number;
  createdAt: string;
}

export interface Goal {
  id: string;
  title: string;
  targetDate: string;
  progress: number;
  total: number;
  emoji: string;
}
