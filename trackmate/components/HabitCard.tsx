import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Habit } from "@/types";

interface Props {
  habit: Habit;
  onToggle: (id: string) => void;
}

export default function HabitCard({ habit, onToggle }: Props) {
  const today = new Date().toISOString().split("T")[0];
  const isDone = habit.completedDates.includes(today);

  return (
    <View style={[styles.card, isDone && styles.cardDone]}>
      <View style={styles.left}>
        <Text style={styles.emoji}>{habit.emoji}</Text>
        <View>
          <Text style={styles.title}>{habit.title}</Text>
          <Text style={styles.streak}>🔥 {habit.streak} day streak</Text>
        </View>
      </View>
      <TouchableOpacity
        style={[styles.check, isDone && styles.checkDone]}
        onPress={() => onToggle(habit.id)}
      >
        <Text style={styles.checkText}>{isDone ? "✓" : ""}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardDone: { backgroundColor: "#f0fdf4" },
  left: { flexDirection: "row", alignItems: "center", gap: 12 },
  emoji: { fontSize: 28 },
  title: { fontSize: 16, fontWeight: "600", color: "#1f2937" },
  streak: { fontSize: 12, color: "#6b7280", marginTop: 2 },
  check: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "#d1d5db",
    alignItems: "center",
    justifyContent: "center",
  },
  checkDone: { backgroundColor: "#22c55e", borderColor: "#22c55e" },
  checkText: { color: "#fff", fontWeight: "700" },
});
