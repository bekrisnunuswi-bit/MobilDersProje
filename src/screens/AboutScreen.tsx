import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import appConfig from '../../app.json';
import MenuButton from '../MenuButton';
import { useTheme } from '../ThemeContext';

// Ödev sahibinin adı soyadı. Boşken satır gösterilmez.
const AD_SOYAD: string = 'Bekri Snunu';

const bilgiler = [
  { etiket: 'Ad Soyad', deger: AD_SOYAD },
  { etiket: 'Öğrenci No', deger: 'B211210567' },
  { etiket: 'Ders', deger: 'BSM447 Mobil Uygulama Geliştirme' },
  { etiket: 'Konu', deger: 'K07 – Tarihte Bugün' },
  { etiket: 'Varyant', deger: 'a – Olaylar' },
  { etiket: 'Ek kural', deger: '7 – Karanlık / aydınlık tema' },
  { etiket: 'Veri kaynağı', deger: 'Vikipedi (Türkçe)' },
  { etiket: 'Teknoloji', deger: 'React Native + Expo' },
  { etiket: 'Sürüm', deger: appConfig.expo.version },
].filter((bilgi) => bilgi.deger !== '');

export default function AboutScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.header,
          { backgroundColor: colors.surface, borderColor: colors.border, paddingTop: insets.top + 12 },
        ]}
      >
        <MenuButton />
        <Text style={[styles.title, { color: colors.text }]}>Hakkında</Text>
      </View>

      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        {bilgiler.map((bilgi) => (
          <View key={bilgi.etiket} style={styles.row}>
            <Text style={[styles.label, { color: colors.muted }]}>{bilgi.etiket}</Text>
            <Text style={[styles.value, { color: colors.text }]}>{bilgi.deger}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    minHeight: 84,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 10,
    borderBottomWidth: 1,
  },
  title: { fontSize: 24, fontWeight: '800' },
  card: { margin: 12, borderRadius: 14, borderWidth: 1, paddingHorizontal: 16, paddingVertical: 6 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12 },
  label: { fontSize: 15, marginRight: 16 },
  value: { flex: 1, fontSize: 15, fontWeight: '600', textAlign: 'right' },
});
