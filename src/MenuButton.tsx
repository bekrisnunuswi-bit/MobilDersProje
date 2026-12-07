import { Ionicons } from '@expo/vector-icons';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TabParamList } from './navigation';
import { useTheme } from './ThemeContext';
import ThemeSwitch from './ThemeSwitch';

// Üç çizgili (☰) düğme: basınca soldan menü açılır.
export default function MenuButton() {
  const navigation = useNavigation<NavigationProp<TabParamList>>();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const [open, setOpen] = useState(false);

  const goTo = (screen: keyof TabParamList) => {
    setOpen(false);
    navigation.navigate(screen);
  };

  return (
    <>
      <TouchableOpacity
        accessibilityLabel="Menüyü aç"
        onPress={() => setOpen(true)}
        style={styles.button}
      >
        <Ionicons name="menu" size={30} color={colors.text} />
      </TouchableOpacity>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <View style={styles.overlay}>
          <View style={[styles.panel, { backgroundColor: colors.surface, paddingTop: insets.top + 16 }]}>
            <Text style={[styles.title, { color: colors.text }]}>Tarihte Bugün</Text>

            <TouchableOpacity style={styles.item} onPress={() => goTo('Events')}>
              <Ionicons name="calendar" size={22} color={colors.primary} />
              <Text style={[styles.itemText, { color: colors.text }]}>Olaylar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.item} onPress={() => goTo('Saved')}>
              <Ionicons name="bookmark" size={22} color={colors.primary} />
              <Text style={[styles.itemText, { color: colors.text }]}>Kaydedilenler</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.item} onPress={() => goTo('About')}>
              <Ionicons name="information-circle" size={22} color={colors.primary} />
              <Text style={[styles.itemText, { color: colors.text }]}>Hakkında</Text>
            </TouchableOpacity>

            <View style={[styles.themeRow, { borderTopColor: colors.border }]}>
              <Text style={[styles.themeText, { color: colors.text }]}>Karanlık tema</Text>
              <ThemeSwitch />
            </View>
          </View>
          <Pressable
            accessibilityLabel="Menüyü kapat"
            style={styles.backdrop}
            onPress={() => setOpen(false)}
          />
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  button: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', marginLeft: -8, marginRight: 4 },
  overlay: { flex: 1, flexDirection: 'row', backgroundColor: 'rgba(0,0,0,0.45)' },
  panel: { width: 280, paddingHorizontal: 16 },
  backdrop: { flex: 1 },
  title: { fontSize: 22, fontWeight: '800', marginBottom: 12 },
  item: { flexDirection: 'row', alignItems: 'center', minHeight: 52 },
  itemText: { fontSize: 17, fontWeight: '600', marginLeft: 14 },
  themeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    marginTop: 8,
    paddingTop: 14,
  },
  themeText: { fontSize: 16, fontWeight: '600' },
});
