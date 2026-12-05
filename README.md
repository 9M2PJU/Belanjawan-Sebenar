<p align="center">
  <img src="/demo.png" alt="Belanjawan Sebenar" />
</p>

# Belanjawan Sebenar

Belanjawan Sebenar ialah alat kewangan peribadi setempat yang mengutamakan privasi. Ia 100% percuma dan sumber terbuka, ditulis dalam NodeJS, dan menyokong penyegerakan antara peranti.

Projek ini ialah fork daripada [Actual Budget](https://github.com/actualbudget/actual) yang diterjemah dan disesuaikan untuk pengguna Malaysia, dengan **Bahasa Melayu sebagai bahasa lalai**.

- Repositori: https://github.com/9M2PJU/Belanjawan-Sebenar
- Instance langsung: https://budget.hamradio.my
- Imej Docker: `ghcr.io/9m2pju/belanjawan-sebenar:latest`
- Lesen: MIT

## Ciri utama

- **Bahasa Melayu sebagai lalai.** Hanya `en.json` (kunci sumber) dan `ms.json` (terjemahan Melayu) dihantar.
- **Kategori lalai untuk Malaysia.** Setiap belanjawan baharu dimulakan dengan kategori yang biasa digunakan di Malaysia.
- **Setempat dan peribadi.** Data disimpan pada peranti atau pelayan anda sendiri.
- **Penyegerakan pilihan.** Gunakan pelayan sendiri untuk berkongsi belanjawan antara peranti.
- **Import penyata bank.** Import CSV, XLSX, OFX/QFX, dan QIF daripada portal perbankan internet Malaysia.

## Panduan pantas: memasukkan pendapatan

Pendapatan seperti **Gaji** dan **Bonus** tidak ditaip terus dalam halaman Belanjawan. Jumlah pada baris Pendapatan diambil daripada transaksi sebenar.

1. Buka **Akaun** dan cipta akaun jika belum ada (contohnya `Bank` atau `Tunai`).
2. Klik **Tambah transaksi**.
3. Isi tarikh, penerima, jumlah positif (contoh `5000`), dan pilih kategori **Gaji** atau **Bonus**.
4. Klik **Simpan**.
5. Buka **Belanjawan**. Jumlah itu muncul dalam lajur **Diterima** dan **Dana tersedia untuk dibelanjakan** bertambah.
6. Agihkan wang kepada kategori perbelanjaan dengan menekan sel **Dibelanjawankan**.

Dalam mod **Envelope** (lalai), sel Gaji memang tidak boleh ditaip. Jika anda mahu lajur Gaji yang boleh ditaip, tukar **Tetapan → Jenis belanjawan** kepada **Tracking**, tetapi cara ini mengubah keseluruhan tingkah laku belanjawan.

## Kategori lalai

### Perbelanjaan Biasa
Makanan & Minuman, Pengangkutan, Bil & Utiliti, Perumahan, Insurans & Takaful, Kesihatan, Keluarga & Pendidikan, Barang Rumah, Peribadi, Hiburan & Langganan, Zakat & Sedekah, Hutang & Cukai, Perbelanjaan Lain.

### Pendapatan
Gaji, Bonus, Komisen, Dividen, Sewa, Pendapatan Lain, Baki Permulaan.

### Pelaburan & Simpanan
Tabung Kecemasan, ASB / ASNB, Tabung Haji, KWSP, Saham & Unit Amanah, Emas, Pelaburan Lain.

Kategori ini disimpan dalam templat `packages/loot-core/default-db.sqlite` dan `packages/loot-core/src/mocks/files/default-budget-template/db.sqlite`.

## Import Penyata Bank

Penyegerakan bank (Bank Sync) telah dikeluarkan daripada fork ini. Semua akaun dan pendapatan dimasukkan secara manual atau melalui import penyata bank.

- Masukkan transaksi secara manual dalam akaun setempat.
- Import fail CSV, XLSX, OFX/QFX, atau QIF yang dimuat turun daripada portal perbankan internet Malaysia.
- Gunakan peraturan untuk mengkategorikan transaksi secara automatik selepas import.

Jangan masukkan kata laluan perbankan internet ke dalam aplikasi.

## Pemasangan dengan Docker

Imej rasmi fork ini diterbitkan ke GitHub Container Registry:

```bash
docker pull ghcr.io/9m2pju/belanjawan-sebenar:latest
```

Contoh `docker-compose.yml`:

```yaml
services:
  belanjawan:
    image: ghcr.io/9m2pju/belanjawan-sebenar:latest
    container_name: belanjawan
    restart: unless-stopped
    ports:
      - "5006:5006"
    volumes:
      - ./data:/data
```

Kemudian jalankan:

```bash
docker compose up -d
```

Buka `http://localhost:5006` dan cipta fail belanjawan pertama anda.

### Sandaran

Semua data belanjawan disimpan dalam direktori `./data`. Sandarkan direktori itu secara berkala:

```bash
tar -czf belanjawan-backup-$(date +%F).tar.gz data/
```

## Pemasangan tanpa Docker

Keperluan:

- Node.js 24
- Yarn 4

```bash
yarn install
yarn build:server
yarn workspace @actual-app/sync-server start
```

Aplikasi akan tersedia di `http://localhost:5006`.

## Pembangunan

```bash
yarn install
yarn start
```

Arahan pembangunan penuh terdapat dalam [dokumentasi komuniti](https://actualbudget.org/docs/contributing/).

Struktur utama:

- `packages/loot-core` - logik teras dan pangkalan data
- `packages/desktop-client` - antara muka web dan desktop
- `packages/desktop-electron` - pembalut Electron
- `packages/sync-server` - pelayan penyegerakan
- `packages/desktop-client/locale` - fail terjemahan

## Terjemahan

Terjemahan Bahasa Melayu disimpan dalam `packages/desktop-client/locale/ms.json`. Untuk menjana semula kunci sumber Inggeris:

```bash
yarn generate:i18n
```

Fail `ms.json` mesti mengandungi semua kunci daripada `en.json`. Skrip `packages/desktop-client/bin/remove-untranslated-languages` akan menyemak dan membuang bahasa lain semasa pembinaan.

## Menyumbang

Sumbangan dialu-alukan. Buka isu atau pull request di [GitHub](https://github.com/9M2PJU/Belanjawan-Sebenar).

## Kredit dan lesen

Projek ini dilesenkan di bawah [MIT](LICENSE.txt). Ia berdasarkan kerja asal [Actual Budget](https://github.com/actualbudget/actual), yang turut dilesenkan di bawah MIT. Terima kasih kepada semua penyumbang Actual Budget.
