import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import HabitCard from "@/components/HabitCard";
import GoalCard from "@/components/GoalCard";
import { useHabits } from "@/hooks/useHabits";
import { defaultGoals } from "@/data/habits";

export default function HomeScreen() {
  const { habits, toggleHabit } = useHabits();
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
  const completedToday = habits.filter((h) =>
    h.completedDates.includes(new Date().toISOString().split("T")[0])
  ).length;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.date}>{today}</Text>
          <Text style={styles.title}>TrackMate</Text>
          <Text style={styles.sub}>
            {completedToday} of {habits.length} habits done today
          </Text>
        </View>

        <Text style={styles.section}>Today's Habits</Text>
        {habits.map((habit) => (
          <HabitCard key={habit.id} habit={habit} onToggle={toggleHabit} />
        ))}

        <Text style={styles.section}>Goals</Text>
        {defaultGoals.map((goal) => (
          <GoalCard key={goal.id} goal={goal} />
        ))}

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f9fafb" },
  container: { flex: 1, paddingHorizontal: 20 },
  header: { paddingTop: 20, marginBottom: 24 },
  date: { fontSize: 13, color: "#9ca3af" },
  title: { fontSize: 28, fontWeight: "800", color: "#1f2937", marginTop: 4 },
  sub: { fontSize: 14, color: "#6b7280", marginTop: 4 },
  section: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1f2937",
    marginBottom: 12,
    marginTop: 8,
  },
});
