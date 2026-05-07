import { Habit } from "@/types";

export const defaultHabits: Habit[] = [
  {
    id: "1",
    title: "Morning Run",
    emoji: "🏃",
    frequency: "daily",
    completedDates: [],
    streak: 3,
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Read 20 pages",
    emoji: "📚",
    frequency: "daily",
    completedDates: [],
    streak: 7,
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    title: "Drink 2L water",
    emoji: "💧",
    frequency: "daily",
    completedDates: [],
    streak: 1,
    createdAt: new Date().toISOString(),
  },
  {
    id: "4",
    title: "Meditate",
    emoji: "🧘",
    frequency: "daily",
    completedDates: [],
    streak: 5,
    createdAt: new Date().toISOString(),
  },
];

export const defaultGoals = [
  {
    id: "1",
    title: "Run 100km this month",
    targetDate: "2026-05-31",
    progress: 42,
    total: 100,
    emoji: "🏅",
  },
  {
    id: "2",
    title: "Read 10 books",
    targetDate: "2026-12-31",
    progress: 3,
    total: 10,
    emoji: "📖",
  },
];
