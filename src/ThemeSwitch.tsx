import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Switch, View } from 'react-native';
import { useTheme } from './ThemeContext';

// Ek kural 7: karanlık / aydınlık tema anahtarı. Seçimi ThemeContext saklar.
export default function ThemeSwitch() {
  const { colors, mode, toggleTheme } = useTheme();

  return (
    <View style={styles.row}>
      <Ionicons name={mode === 'dark' ? 'moon' : 'sunny'} size={20} color={colors.primary} />
      <Switch
        accessibilityLabel="Karanlık tema"
        value={mode === 'dark'}
        onValueChange={toggleTheme}
        trackColor={{ false: colors.border, true: colors.primary }}
        thumbColor="#FFFFFF"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
});
