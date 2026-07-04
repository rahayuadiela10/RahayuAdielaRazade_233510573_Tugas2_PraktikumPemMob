# Jadwal Kuliah App

Tugas Praktikum Pemrograman Mobile — Handling Lists & Data Rendering.
Aplikasi jadwal kuliah statis pakai React Native (Expo), tiga teknik render list digabung dalam satu proyek: `.map()`, `FlatList`, dan `SectionList`.

## Struktur

```
JadwalKuliahApp/
├── App.js                     # entry point, tab switcher manual antar 3 halaman
├── data/
│   ├── matkul.js               # array statis mata kuliah (buat .map())
│   ├── pertemuan.js            # array statis pertemuan, 12 item (buat FlatList)
│   └── jadwal.js               # array section per hari (buat SectionList)
└── screens/
    ├── RingkasanMatkul.js       # Halaman 1 — .map()
    ├── DaftarPertemuan.js       # Halaman 2 — FlatList
    └── JadwalMingguan.js        # Halaman 3 — SectionList
```

## Cara jalanin di Expo Go

1. Extract dulu file zip ini.
2. Buka terminal, masuk ke folder proyek:
   ```
   cd JadwalKuliahApp
   ```
3. Install dependency:
   ```
   npm install
   ```
4. Jalankan server Expo:
   ```
   npx expo start
   ```
5. Scan QR code yang muncul di terminal pakai aplikasi Expo Go di HP.

Kalau QR gak kebaca, pastikan laptop dan HP nyambung ke WiFi yang sama, atau pakai mode tunnel:
```
npx expo start --tunnel
```

## Catatan implementasi

- **Halaman Ringkasan Matkul** — render array `dataMatkul` pakai `.map()`, tiap item punya `key` unik dari `item.id`.
- **Halaman Daftar Pertemuan** — pakai `FlatList` dengan `keyExtractor`, `ItemSeparatorComponent`, `ListHeaderComponent`, dan `ListEmptyComponent`, sudah lengkap keempatnya.
- **Halaman Jadwal Mingguan** — pakai `SectionList`, data dikelompokkan per hari (Senin, Selasa, Rabu), header seksi dikasih background dan warna beda biar kelihatan jelas dibanding item biasa.
- Semua data hardcode di folder `data/`, gak ada fetch dari API atau database eksternal, sesuai ketentuan tugas.
