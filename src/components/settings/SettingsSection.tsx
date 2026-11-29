import { useTheme } from "@/hooks/use-theme";
import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

type SettingsSectionProps = {
  title: string;
  children: ReactNode;
};

export default function SettingsSection({
  title,
  children,
}: SettingsSectionProps) {
  const theme = useTheme();

  return (
    <View style={styles.section}>
      <Text
        accessibilityRole="header"
        style={[styles.title, { color: theme.textSecondary }]}
      >
        {title.toUpperCase()}
      </Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: 10,
  },
  title: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.8,
    marginHorizontal: 4,
  },
});
