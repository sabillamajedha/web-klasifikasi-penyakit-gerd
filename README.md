# GERDClass

Sistem klasifikasi penyakit GERD (Gastroesophageal Reflux Disease) berbasis
algoritma **K-Nearest Neighbor (KNN)** dan **Naive Bayes**.

## Fitur

- **Login Petugas** — nama dan peran petugas (Dokter/Perawat/Admin)
- **Dashboard** — ringkasan dataset, akurasi model, grafik distribusi label,
  jumlah pasien dan klasifikasi
- **Klasifikasi** — input gejala pasien, hasil prediksi KNN & Naive Bayes,
  confidence score, rekomendasi, cetak hasil (print)
- **Evaluasi Model** — split data 80:20, akurasi/presisi/recall/F1,
  confusion matrix, dan grafik perbandingan (Recharts)
- **Dataset** — tabel 500 data dengan filter label, pencarian, dan pagination
- **Data Pasien** — CRUD data pasien rumah sakit
- **Riwayat** — semua hasil klasifikasi tercatat per pasien & petugas
- **Tentang** — penjelasan GERD, cara kerja algoritma, dan disclaimer

## Struktur Kode (per fitur)

```
src/
├── algorithms/     # knn.js, naiveBayes.js, metrics.js
├── components/     # Navbar.jsx/css, Footer.jsx/css
├── data/           # dataset.js (500 data)
├── pages/          # Dashboard, Classification, Evaluation, Dataset,
│                   # Patients, History, Login, About (tiap halaman punya CSS sendiri)
├── styles/         # common.css
├── utils/          # storage.js (localStorage helper)
├── App.jsx
└── main.jsx
```

Semua data disimpan di `localStorage` sehingga mudah diintegrasikan ke API
backend rumah sakit (misal SIMRS) di tahap pengembangan lanjut.

## Menjalankan

```bash
npm install
npm run dev
```

Build produksi: `npm run build` — Lint: `npm run lint`.

> Hasil klasifikasi hanya untuk edukasi/penelitian dan bukan pengganti
> diagnosis medis profesional.
