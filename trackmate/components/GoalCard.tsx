import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Goal } from "@/types";
import ProgressRing from "./ProgressRing";

export default function GoalCard({ goal }: { goal: Goal }) {
  return (
    <View style={styles.card}>
      <View style={styles.left}>
        <Text style={styles.emoji}>{goal.emoji}</Text>
        <View>
          <Text style={styles.title}>{goal.title}</Text>
          <Text style={styles.sub}>
            {goal.progress} / {goal.total} done
          </Text>
          <Text style={styles.date}>Due {goal.targetDate}</Text>
        </View>
      </View>
      <ProgressRing progress={goal.progress} total={goal.total} />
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
  left: { flexDirection: "row", alignItems: "center", gap: 12, flex: 1 },
  emoji: { fontSize: 28 },
  title: { fontSize: 15, fontWeight: "600", color: "#1f2937", flexShrink: 1 },
  sub: { fontSize: 12, color: "#6b7280", marginTop: 2 },
  date: { fontSize: 11, color: "#9ca3af", marginTop: 2 },
});
