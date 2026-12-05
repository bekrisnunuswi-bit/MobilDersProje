import { Ionicons } from '@expo/vector-icons';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { RootStackParamList } from '../navigation';
import { useSaved } from '../SavedContext';
import { useTheme } from '../ThemeContext';

type DetailRoute = RouteProp<RootStackParamList, 'Detail'>;

export default function DetailScreen() {
  const route = useRoute<DetailRoute>();
  const navigation = useNavigation();
  const { event } = route.params;
  const { colors } = useTheme();
  const { isSaved, toggleSaved } = useSaved();
  const saved = isSaved(event.id);
  // API'deki title alt çizgili gelir (Ör. "Ay_Yılı"); okunur hâli titles.normalized alanında.
  const title =
    event.page?.titles?.normalized ?? event.page?.title?.replace(/_/g, ' ') ?? 'Tarihte Bugün';

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      {event.page?.thumbnail?.source ? (
        <Image source={{ uri: event.page.thumbnail.source }} style={styles.image} resizeMode="cover" />
      ) : null}
      <View style={[styles.content, { backgroundColor: colors.surface }]}>
        <View style={styles.yearRow}>
          <Text style={[styles.year, { color: colors.primary }]}>{event.year}</Text>
          <TouchableOpacity onPress={() => navigation.goBack()} accessibilityLabel="Geri dön">
            <Ionicons name="close-circle" size={30} color={colors.muted} />
          </TouchableOpacity>
        </View>
        <Text style={[styles.title, { color: colors.text }]}>
          {title}
        </Text>
        <Text style={[styles.text, { color: colors.text }]}>{event.text}</Text>
        {event.page?.extract ? (
          <Text style={[styles.extract, { color: colors.muted }]}>{event.page.extract}</Text>
        ) : null}
        <TouchableOpacity
          style={[styles.saveButton, { backgroundColor: saved ? colors.danger : colors.primary }]}
          onPress={() => toggleSaved(event)}
        >
          <Ionicons name={saved ? 'trash-outline' : 'bookmark-outline'} size={20} color="#FFFFFF" />
          <Text style={styles.saveText}>
            {saved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  image: { width: '100%', height: 220 },
  content: { margin: 12, borderRadius: 16, padding: 16 },
  yearRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  year: { fontSize: 18, fontWeight: '800' },
  title: { fontSize: 26, fontWeight: '800', marginTop: 8, marginBottom: 12 },
  text: { fontSize: 17, lineHeight: 25 },
  extract: { marginTop: 16, fontSize: 15, lineHeight: 23 },
  saveButton: {
    height: 52,
    borderRadius: 12,
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveText: { color: '#FFFFFF', fontSize: 16, fontWeight: '800', marginLeft: 8 },
});
