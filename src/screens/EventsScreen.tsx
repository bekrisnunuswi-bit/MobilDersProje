import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { getTodayEvents } from '../api';
import { useTheme } from '../ThemeContext';
import { RootStackParamList } from '../navigation';
import { EventRecord } from '../types';

type Navigation = NativeStackNavigationProp<RootStackParamList>;

export default function EventsScreen() {
  const navigation = useNavigation<Navigation>();
  const { colors, mode, toggleTheme } = useTheme();
  const [events, setEvents] = useState<EventRecord[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const loadEvents = useCallback(async (refresh = false) => {
    if (refresh) setRefreshing(true);
    else setLoading(true);
    setError('');
    try {
      setEvents(await getTodayEvents());
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Beklenmeyen bir hata oluştu');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase('tr');
    if (!needle) return events;
    return events.filter((event) =>
      `${event.year} ${event.text}`.toLocaleLowerCase('tr').includes(needle),
    );
  }, [events, query]);

  const renderItem = ({ item, index }: { item: EventRecord; index: number }) => {
    const currentYear = new Date().getFullYear();
    const numericYear = Number(item.year);
    const yearsAgo = /^\d+$/.test(item.year) ? `${currentYear - numericYear} yıl önce` : '';

    return (
      <TouchableOpacity
        style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
        onPress={() => navigation.navigate('Detail', { event: item })}
        activeOpacity={0.75}
      >
        <View style={styles.row}>
          <View style={[styles.yearBadge, { backgroundColor: colors.primary }]}>
            <Text style={styles.yearText}>{item.year}</Text>
          </View>
          <View style={styles.cardText}>
            <Text style={[styles.eventText, { color: colors.text }]} numberOfLines={3}>
              {item.text}
            </Text>
            {yearsAgo ? (
              <Text style={[styles.yearsAgo, { color: colors.muted }]}>{yearsAgo}</Text>
            ) : null}
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.muted} />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View>
          <Text style={[styles.title, { color: colors.text }]}>Tarihte Bugün</Text>
          <Text style={[styles.subtitle, { color: colors.muted }]}>
            {filtered.length} {filtered.length === 1 ? 'olay' : 'olay'}
          </Text>
        </View>
        <TouchableOpacity
          accessibilityLabel="Temayı değiştir"
          onPress={toggleTheme}
          style={[styles.themeButton, { backgroundColor: colors.background }]}
        >
          <Ionicons name={mode === 'dark' ? 'sunny' : 'moon'} size={22} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={[styles.searchBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Ionicons name="search" size={20} color={colors.muted} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Olay veya yıl ara"
          placeholderTextColor={colors.muted}
          style={[styles.input, { color: colors.text }]}
          autoCorrect={false}
          clearButtonMode="while-editing"
        />
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Ionicons name="cloud-offline-outline" size={48} color={colors.danger} />
          <Text style={[styles.errorText, { color: colors.text }]}>{error}</Text>
          <TouchableOpacity
            style={[styles.retry, { backgroundColor: colors.primary }]}
            onPress={() => loadEvents()}
          >
            <Text style={styles.retryText}>Tekrar dene</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => loadEvents(true)}
              tintColor={colors.primary}
            />
          }
          ListEmptyComponent={
            <View style={styles.center}>
              <Text style={[styles.emptyText, { color: colors.muted }]}>Sonuç bulunamadı</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    minHeight: 84,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 10,
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { fontSize: 24, fontWeight: '800' },
  subtitle: { marginTop: 2, fontSize: 14 },
  themeButton: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  searchBox: {
    margin: 12,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: { flex: 1, height: '100%', marginLeft: 8, fontSize: 16 },
  list: { paddingHorizontal: 12, paddingBottom: 24 },
  card: { borderRadius: 14, borderWidth: 1, padding: 12, marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center' },
  yearBadge: { minWidth: 58, height: 58, borderRadius: 12, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 },
  yearText: { color: '#FFFFFF', fontWeight: '800', fontSize: 16 },
  cardText: { flex: 1, marginHorizontal: 12 },
  eventText: { fontSize: 15, lineHeight: 21, fontWeight: '600' },
  yearsAgo: { marginTop: 5, fontSize: 13 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  errorText: { textAlign: 'center', fontSize: 16, marginVertical: 14 },
  retry: { borderRadius: 10, paddingHorizontal: 20, paddingVertical: 12 },
  retryText: { color: '#FFFFFF', fontWeight: '700' },
  emptyText: { fontSize: 16 },
});
