import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Habit } from "@/types";
import { defaultHabits } from "@/data/habits";

const STORAGE_KEY = "trackmate_habits";

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>(defaultHabits);

  useEffect(() => {
    loadHabits();
  }, []);

  const loadHabits = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) setHabits(JSON.parse(stored));
    } catch (e) {
      console.log("Failed to load habits", e);
    }
  };

  const saveHabits = async (updated: Habit[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setHabits(updated);
    } catch (e) {
      console.log("Failed to save habits", e);
    }
  };

  const toggleHabit = (id: string) => {
    const today = new Date().toISOString().split("T")[0];
    const updated = habits.map((habit) => {
      if (habit.id !== id) return habit;
      const alreadyDone = habit.completedDates.includes(today);
      return {
        ...habit,
        completedDates: alreadyDone
          ? habit.completedDates.filter((d) => d !== today)
          : [...habit.completedDates, today],
        streak: alreadyDone ? habit.streak - 1 : habit.streak + 1,
      };
    });
    saveHabits(updated);
  };

  return { habits, toggleHabit };
}
