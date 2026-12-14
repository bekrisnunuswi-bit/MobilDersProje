# B211210567 - BSM447 Dönem Ödevi

- Ad soyad: Bekri Snunu
- Öğrenci numarası: B211210567
- Konu: K07 - Tarihte Bugün (Wikipedia Türkçe)
- Varyant: a - Olaylar
- Ek kural: 7 - Karanlık/Aydınlık tema
- Kalıcı veri: AsyncStorage (kaydedilen olaylar ve tema seçimi)

## Uygulama

Uygulama üç ekran içerir:

1. Liste: Bugünün ay ve gününü Wikipedia On This Day API adresine göndererek olayları çeker, arar ve en yeniden eskiye sıralar.
2. Detay: Seçilen olayın yılını, başlığını, açıklamasını ve görselini gösterir. Kayıt ekleme/çıkarma yapılabilir.
3. Kaydedilenler: AsyncStorage ile saklanan kayıtları gösterir; uygulama kapatılıp açıldığında korunur.

Tema, liste ekranının sağ üstündeki ya da ☰ menüdeki anahtarla değişir; seçim saklanır ve uygulama aynı temayla açılır.

## Çalıştırma

```powershell
npm install
npx expo-doctor
npx expo start
```

## Ekran Görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| ![Liste](docs/liste.png) | ![Detay](docs/detay.png) | ![Kaydedilenler](docs/kaydedilenler.png) |

## APK

APK bağlantısı: _eklenecek_

Yeniden üretmek için:

```powershell
npx eas-cli build -p android --profile preview
```

## Ekran Kaydı

Üç ekranı gösteren kayıt (40 saniye): [docs/ekran-kaydi.mp4](docs/ekran-kaydi.mp4)
