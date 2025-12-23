# Mobil Programlama - Lab 11

React Native Lab 6: State Yönetimi ve Yerel Kalıcılık  
2025-12-22

## Öğrenci Bilgileri
- Öğrenci Adı: Muhammed seymen
- Öğrenci Numarası: 220404904

## Proje Hakkında
Tercihler ve kimlik doğrulama akışını gösteren, çok ekranlı bir React Native / Expo uygulaması. Global auth state, kalıcı oturum ve tema tercihi içerir.

## Kurulum
```bash
cd PreferencesApp
npm install
```

## Çalıştırma
```bash
npm start
# veya
npm run android
npm run ios   # macOS gerekir, aksi halde Expo Go ile test edin
npm run web
```

## Özellikler
- Giriş / çıkış akışı (sahte auth)
- AsyncStorage ile kalıcı oturum
- Context API ile global kullanıcı state’i
- Tema tercihi (açık / koyu) ve kalıcılık
- Ayarlar ekranı ve custom hook kullanımı

## Klasör Yapısı
- `App.js`: Navigation ve provider kurulumu
- `context/AuthContext.js`: Auth state ve kalıcılık
- `hooks/useTheme.js`: Tema tercih hook’u
- `screens/`: Login, Home, Settings ekranları

