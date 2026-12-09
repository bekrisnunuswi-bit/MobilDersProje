import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MenuButton from '../MenuButton';
import { RootStackParamList } from '../navigation';
import { useSaved } from '../SavedContext';
import { useTheme } from '../ThemeContext';
import { EventRecord } from '../types';

type Navigation = NativeStackNavigationProp<RootStackParamList>;

export default function SavedScreen() {
  const navigation = useNavigation<Navigation>();
  const insets = useSafeAreaInsets();
  const { saved } = useSaved();
  const { colors } = useTheme();

  const renderItem = ({ item }: { item: EventRecord }) => (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
      onPress={() => navigation.navigate('Detail', { event: item })}
    >
      <View style={[styles.yearBadge, { backgroundColor: colors.primary }]}>
        <Text style={styles.yearText}>{item.year}</Text>
      </View>
      <View style={styles.cardText}>
        <Text style={[styles.text, { color: colors.text }]} numberOfLines={3}>
          {item.text}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.muted} />
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.header,
          { backgroundColor: colors.surface, borderColor: colors.border, paddingTop: insets.top + 12 },
        ]}
      >
        <MenuButton />
        <View>
          <Text style={[styles.title, { color: colors.text }]}>Kaydedilenler</Text>
          <Text style={[styles.count, { color: colors.muted }]}>{saved.length} kayıt</Text>
        </View>
      </View>
      <FlatList
        data={saved}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="bookmark-outline" size={54} color={colors.muted} />
            <Text style={[styles.emptyText, { color: colors.muted }]}>Henüz kayıt yok</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { minHeight: 84, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 10, borderBottomWidth: 1 },
  title: { fontSize: 24, fontWeight: '800' },
  count: { marginTop: 2 },
  list: { padding: 12, flexGrow: 1 },
  card: { borderRadius: 14, borderWidth: 1, padding: 12, marginBottom: 8, flexDirection: 'row', alignItems: 'center' },
  yearBadge: { width: 58, height: 58, borderRadius: 12, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 },
  yearText: { color: '#FFFFFF', fontWeight: '800', fontSize: 16 },
  cardText: { flex: 1, marginHorizontal: 12 },
  text: { fontSize: 15, lineHeight: 21, fontWeight: '600' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 180 },
  emptyText: { marginTop: 10, fontSize: 16 },
});
