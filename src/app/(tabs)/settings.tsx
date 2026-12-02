import NutritionGoals from "@/components/nutrition/NutritionGoals";
import SettingsSection from "@/components/settings/SettingsSection";
import { useNutrition } from "@/context/NutritionContext";
import { useTheme } from "@/hooks/use-theme";
import Constants from "expo-constants";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function GoalsScreen() {
  const { goals, saveGoals } = useNutrition();
  const theme = useTheme();
  const version = Constants.expoConfig?.version ?? "1.0.0";

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.background }}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={[styles.title, { color: theme.text }]}>Settings</Text>

      <SettingsSection title="Account">
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>
            Not signed in
          </Text>
          <Text style={[styles.cardText, { color: theme.textSecondary }]}>
            Your data is stored on this device only. Accounts and syncing are
            coming soon.
          </Text>
        </View>
      </SettingsSection>

      <SettingsSection title="Daily Goals">
        <View style={[styles.current, { backgroundColor: theme.primarySoft }]}>
          <Text style={[styles.currentLabel, { color: theme.primaryText }]}>
            CURRENT GOALS
          </Text>
          <Text style={[styles.currentValue, { color: theme.text }]}>
            {goals
              ? `${goals.calorieGoal} kcal · ${goals.proteinGoal} g protein`
              : "No goals set yet"}
          </Text>
        </View>

        <NutritionGoals onSave={saveGoals} />

        <Text style={[styles.note, { color: theme.textSecondary }]}>
          Your goals apply to every day you view.
        </Text>
      </SettingsSection>

      <SettingsSection title="About">
        <Text style={[styles.note, { color: theme.textSecondary }]}>
          Version {version}
        </Text>
      </SettingsSection>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 16,
    shadowColor: "#000000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  rowLabel: {
    fontSize: 15,
    fontWeight: "600",
  },
  rowValue: {
    fontSize: 15,
  },
  card: {
    borderRadius: 20,
    padding: 16,
    gap: 6,
    shadowColor: "#000000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  cardText: {
    fontSize: 14,
    lineHeight: 21,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 120,
    gap: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
  },
  current: {
    borderRadius: 20,
    padding: 16,
    gap: 4,
  },
  currentLabel: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.8,
  },
  currentValue: {
    fontSize: 20,
    fontWeight: "700",
  },
  note: {
    fontSize: 14,
    lineHeight: 21,
    marginHorizontal: 4,
  },
});
