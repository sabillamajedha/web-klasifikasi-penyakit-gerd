# Rencana Integrasi Deep Learning ke GERDClass

> Dokumen kerja untuk skripsi. Fokus: membuat integrasi deep learning yang
> **bisa dipertanggungjawabkan secara metodologis**, bukan sekadar menambah
> algoritma baru di tampilan.

---

## 1. Audit kondisi proyek saat ini

| Aspek | Kondisi |
|---|---|
| Frontend | React 19 + Vite, React Router, Recharts, Lucide |
| Penyimpanan | `localStorage` (user, pasien, riwayat) |
| Dataset | 500 baris, 10 fitur: `age` + 9 gejala biner |
| Label | Biner: `GERD` (266) dan `NON-GERD` (234) |
| Model | KNN (k = 3, Euclidean, min-max) dan Naive Bayes (Bernoulli + Laplace) |
| Evaluasi | Single split 80:20, akurasi/presisi/recall/F1, confusion matrix |
| Backend | Belum ada |
| Pipeline training | Belum ada; model dilatih ulang di browser setiap prediksi |

### Gap yang harus ditutup sebelum DL masuk

1. **Belum ada pipeline pelatihan yang reproducible.** DL butuh training script,
   artefak model, pencatatan hyperparameter, dan versi dataset.
2. **Evaluasi masih single split.** Untuk skripsi, perlu stratified split +
   cross-validation agar hasil tidak bergantung pada satu pembagian data.
3. **Fungsi shuffle saat ini kurang tepat.** `sort(() => rand() - 0.5)` bukan
   Fisher-Yates dan distribusinya bias. Ganti dengan stratified shuffle.
4. **Naive Bayes tidak memakai `age`.** KNN dan MLP memakai usia, NB tidak.
   Perbandingan model jadi tidak adil. Perlu disamakan: usia dibinning untuk NB,
   atau semua model hanya memakai 9 gejala biner.
5. **Asal dataset harus jelas.** Dataset 500 baris perlu diverifikasi: data asli
   RS/klinik, data publik, atau sintetis. Jika sintetis, klaim klinis harus
   dibatasi dan dijelaskan di metodologi.
6. **Belum ada pemisahan training/inference.** Saat ini KNN dan NB dihitung di
   browser. DL sebaiknya dilayani oleh service Python agar preprocessing dan
   model konsisten.

---

## 2. Opsi integrasi deep learning

| Opsi | Data yang dibutuhkan | Kompleksitas | Kekuatan untuk skripsi | Risiko |
|---|---|---|---|---|
| **A. MLP untuk data tabular** | Dataset 500 x 10 yang sudah ada | Rendah–sedang | Perbandingan adil dengan KNN & NB; cepat; tidak perlu data baru | Dataset kecil; MLP bisa kalah dari KNN; kesan "DL tempelan" |
| **B. IndoBERT untuk teks keluhan** | 500+ teks keluhan berlabel | Tinggi | Nuansa DL kuat; cocok jika RS punya catatan teks | Perlu data teks baru, anotasi, GPU, waktu lebih lama |
| **C. CNN untuk citra endoskopi** | Citra endoskopi berlabel | Sangat tinggi | Kontribusi medis paling kuat | Perlu izin etik, dataset citra, validasi dokter; risiko tinggi |
| **D. Hybrid/stacking KNN + NB + MLP** | Dataset yang sama | Sedang | Potensi akurasi lebih baik | Sulit dijelaskan; rawan overfit; tidak disarankan sebagai model utama |

### Rekomendasi

**Opsi A** untuk jalur utama, dengan tambahan **XAI (explainable AI)** dan
perbandingan model. Alasannya:

- Memakai dataset dan aplikasi yang sudah ada.
- DL tidak harus menang agar skripsi tetap valid; justru perbandingan yang
  jujur adalah kontribusi.
- XAI memberi nilai tambah klinis: sistem tidak hanya memberi label, tetapi
  menunjukkan gejala yang paling memengaruhi prediksi.
- Opsi B/C bisa menjadi pengembangan lanjutan jika data tersedia.

---

## 3. Judul dan rumusan penelitian

### Judul utama (paling aman)

> **Perbandingan K-Nearest Neighbor, Naive Bayes, dan Multilayer Perceptron
> untuk Klasifikasi Penyakit GERD Berbasis Web**

### Judul alternatif

1. **Implementasi Deep Learning dengan Multilayer Perceptron dan Explainable AI
   untuk Deteksi Dini GERD Berbasis Web**
2. **Penerapan IndoBERT untuk Klasifikasi GERD Berdasarkan Teks Keluhan Pasien
   pada Aplikasi Web**
3. **Klasifikasi Citra Endoskopi GERD Menggunakan Convolutional Neural Network
   Berbasis Web**

Hindari kata "diagnosis otomatis". Gunakan "klasifikasi", "deteksi dini", atau
"kecurigaan GERD", karena sistem hanya alat bantu.

### Rumusan masalah (contoh)

1. Bagaimana merancang sistem klasifikasi GERD berbasis web yang
   mengintegrasikan KNN, Naive Bayes, dan MLP?
2. Bagaimana performa MLP dibandingkan KNN dan Naive Bayes pada dataset GERD
   yang digunakan?
3. Apakah integrasi deep learning dan XAI dapat membantu petugas memahami
   dasar prediksi sistem?

### Batasan masalah

- Data pasien dewasa.
- Fitur berasal dari gejala dan usia, bukan hasil endoskopi/pH monitoring.
- Label mengikuti kriteria yang ditetapkan (mis. GERDQ atau diagnosis dokter).
- Sistem adalah alat bantu, bukan pengganti diagnosis.

---

## 4. Metodologi

### 4.1 Dataset

Yang wajib didokumentasikan:

- Sumber data: primer (kuesioner/RS) atau sekunder (dataset publik).
- Kriteria inklusi/eksklusi.
- Cara pelabelan: GERDQ score >= 8, diagnosis gastroenterolog, atau label lain.
- Jumlah sampel dan distribusi kelas.
- Izin etik, informed consent, dan anonymization.
- Definisi setiap fitur.

**Jika data 500 baris saat ini sintetis**, ada dua pilihan:

1. Kumpulkan data riil (lebih disarankan). Minimal 300–500 responden, ideal
   1000+ untuk DL.
2. Tetap pakai data sintetis, tetapi nyatakan bahwa penelitian bersifat
   **simulasi/metodologis**, bukan validasi klinis. Ini harus tertulis jelas di
   batasan masalah.

### 4.2 Preprocessing

- Usia: standardisasi memakai mean/std **dari data latih saja**.
- Gejala biner: biarkan 0/1, atau standardisasi semua fitur untuk MLP.
- Untuk NB: binning usia (mis. <30, 30–39, 40–49, 50–59, >=60) agar adil.
- Tidak ada data leakage: scaler di-fit di dalam fold training.
- Split: stratified 80:20 untuk hold-out test; 5-fold stratified CV pada data
  latih untuk pemilihan model.
- Untuk data longitudinal, split berdasarkan pasien, bukan baris.

### 4.3 Model MLP

Arsitektur yang disarankan (tabular, 10 fitur):

```python
import torch
import torch.nn as nn

class GERDMLP(nn.Module):
    def __init__(self, n_features: int = 10):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(n_features, 32),
            nn.ReLU(),
            nn.Dropout(0.20),
            nn.Linear(32, 16),
            nn.ReLU(),
            nn.Dropout(0.20),
            nn.Linear(16, 1),  # logit
        )

    def forward(self, x):
        return self.net(x).squeeze(1)
```

Konfigurasi awal:

| Komponen | Nilai |
|---|---|
| Loss | `BCEWithLogitsLoss` + `pos_weight` untuk class imbalance |
| Optimizer | AdamW, lr = 1e-3, weight decay = 1e-4 |
| Batch size | 32 |
| Epoch | maks. 300, early stopping patience 20 |
| Scheduler | `ReduceLROnPlateau` |
| Threshold | 0.5; opsional tuning threshold di validation untuk memaksimalkan recall |
| Seed | 42 (set `torch`, `numpy`, `random`) |

Catatan: 500 baris tergolong kecil untuk DL. Jangan memakai arsitektur besar.
MLP 32–16 sudah cukup; kalau mau pembanding DL lain, pertimbangkan TabNet atau
FT-Transformer sebagai **future work**, bukan model utama.

### 4.4 Pelatihan

- Latih di Python (PyTorch), simpan:
  - `gerd_mlp.pt` (state dict),
  - `scaler.json` (mean/std),
  - `metrics.json`,
  - `history.json` (loss/accuracy per epoch),
  - `config.json` (hyperparameter + versi dataset).
- Jangan melatih model di browser untuk kebutuhan skripsi. Browser hanya
  melakukan inference.
- Simpan kurva training/validation untuk lampiran skripsi.

### 4.5 Evaluasi

Metrik:

- Accuracy, precision, recall, F1-score.
- ROC-AUC dan PR-AUC (lebih informatif untuk data tidak seimbang).
- Specificity dan NPV (opsional, relevan untuk skrining).
- Confusion matrix.
- 95% confidence interval via bootstrap.

Uji statistik:

- **McNemar test** untuk membandingkan prediksi antar model pada test set.
- **Wilcoxon signed-rank** atau repeated cross-validation untuk skor per fold.
- Laporkan effect size, bukan hanya p-value.

Yang harus dihindari:

- Memilih model berdasarkan test set (test set hanya dipakai sekali di akhir).
- Melaporkan akurasi tanpa baseline.
- Menyembunyikan hasil jika MLP kalah. Justru diskusikan mengapa.

### 4.6 XAI (nilai tambah skripsi)

- **Global**: permutation importance untuk melihat fitur paling berpengaruh.
- **Local**: SHAP (`DeepExplainer`/`KernelExplainer`) atau Captum
  `IntegratedGradients` untuk menjelaskan prediksi per pasien.
- Tampilkan 3 fitur teratas dan arah kontribusinya di halaman klasifikasi.
- Jelaskan bahwa XAI bukan kausalitas, hanya kontribusi fitur terhadap model.

### 4.7 Evaluasi sistem

- Black-box testing (functional testing) semua halaman.
- Usability testing dengan SUS (System Usability Scale), 10–20 responden
  (dokter/perawat/mahasiswa kedokteran).
- Waktu respons prediksi (< 1 detik untuk inference lokal/API).
- Uji coba skenario: model sepakat, model tidak sepakat, confidence rendah.

---

## 5. Arsitektur sistem

### Rekomendasi: React + FastAPI + PyTorch

```
┌─────────────────────┐        HTTP/JSON        ┌──────────────────────┐
│  React + Vite       │ ──────────────────────> │  FastAPI             │
│  (frontend)         │ <────────────────────── │  - validasi input    │
│                     │                         │  - preprocessing     │
│  - form klasifikasi │                         │  - inference KNN/NB  │
│  - hasil & XAI      │                         │  - inference MLP     │
│  - evaluasi         │                         │  - XAI               │
└─────────────────────┘                         └──────────┬───────────┘
                                                           │
                                                ┌──────────▼───────────┐
                                                │ SQLite / PostgreSQL  │
                                                │ + artefak model      │
                                                └──────────────────────┘
```

Alternatif jika harus tetap static (tanpa server):

- Latih PyTorch → export ke ONNX → jalankan dengan `onnxruntime-web`.
- Metrik evaluasi dan training history di-precompute di Python, disimpan JSON.
- XAI lokal sulit dilakukan di browser; tampilkan global feature importance saja.
- Kelebihan: bisa di-deploy ke Vercel/Netlify. Kekurangan: kurang kuat untuk
  narrative skripsi tentang sistem terintegrasi.

### Struktur folder yang disarankan

```
gerd-class/
├── src/                        # frontend React yang sudah ada
│   ├── services/api.js         # wrapper fetch ke backend
│   ├── algorithms/             # KNN & NB (fallback / pembanding)
│   └── pages/                  # tambah halaman ModelDL
├── ml-service/
│   ├── app/
│   │   ├── main.py             # FastAPI
│   │   ├── schemas.py          # Pydantic
│   │   ├── predictor.py        # load model + inference
│   │   └── explainer.py        # SHAP/Captum
│   ├── training/
│   │   ├── train.py
│   │   ├── evaluate.py
│   │   └── export_metrics.py
│   ├── models/
│   │   ├── gerd_mlp.pt
│   │   ├── scaler.json
│   │   ├── metrics.json
│   │   └── history.json
│   ├── notebooks/
│   │   ├── 01_eda.ipynb
│   │   └── 02_training.ipynb
│   ├── tests/
│   ├── requirements.txt
│   └── Dockerfile
└── docs/
    └── RENCANA_DEEP_LEARNING.md
```

### API yang disarankan

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/health` | Cek service |
| GET | `/api/model-info` | Arsitektur, hyperparameter, metrik |
| POST | `/api/predict` | Prediksi KNN, NB, MLP + XAI |
| GET | `/api/history` | Riwayat (jika pindah dari localStorage) |
| POST | `/api/history` | Simpan riwayat |
| GET | `/api/patients` | Data pasien (opsional) |

Contoh request:

```json
{
  "age": 45,
  "heartburn": 1,
  "regurgitation": 1,
  "epigastricPain": 0,
  "nausea": 0,
  "dysphagia": 0,
  "nightSymptoms": 1,
  "bloating": 1,
  "belching": 0,
  "chestPain": 1
}
```

Contoh response:

```json
{
  "models": {
    "knn": { "label": "GERD", "confidence": 0.67 },
    "nb":  { "label": "GERD", "confidence": 0.81 },
    "mlp": { "label": "GERD", "probability": 0.88, "threshold": 0.5 }
  },
  "agreement": { "unanimous": true, "gerd_votes": 3, "total": 3 },
  "explanation": [
    { "feature": "heartburn", "impact": 0.24, "direction": "mendukung GERD" },
    { "feature": "regurgitation", "impact": 0.18, "direction": "mendukung GERD" },
    { "feature": "nightSymptoms", "impact": 0.11, "direction": "mendukung GERD" }
  ],
  "recommendation": "Gejala mengarah ke GERD. Disarankan konsultasi dokter."
}
```

---

## 6. Perubahan di frontend

| Halaman | Perubahan |
|---|---|
| **Dashboard** | Tambah kartu akurasi MLP; badge "model terbaik"; ringkasan 3 model |
| **Klasifikasi** | Kartu hasil ketiga (MLP) + confidence; badge kesepakatan model; daftar faktor XAI; loading/error state |
| **Evaluasi** | Kartu MLP; bar chart 3 model; ROC curve; training history; confusion matrix MLP; tabel hyperparameter |
| **Dataset** | Tambah keterangan sumber data dan jumlah kelas |
| **Riwayat** | Kolom MLP, confidence, dan status kesepakatan |
| **Tentang** | Penjelasan MLP, cara training, XAI, dan batasan |
| **Model DL (baru)** | Arsitektur, hyperparameter, kurva training, metrik, feature importance |

Detail UI:

- Gunakan warna berbeda untuk MLP (mis. ungu `#7c3aed`) agar tidak tertukar
  dengan KNN (hijau) dan NB (oranye).
- Jika model tidak sepakat, tampilkan peringatan: "Model tidak sepakat.
  Pertimbangkan konsultasi tenaga kesehatan."
- Jangan menampilkan probabilitas seolah-olah probabilitas klinis. Tulis
  "skor keyakinan model".
- Sertakan disclaimer yang sudah ada di setiap hasil.

---

## 7. Roadmap

| Minggu | Aktivitas | Output |
|---|---|---|
| 1 | Konfirmasi sumber data, izin etik, studi literatur | Proposal & dataset jelas |
| 2 | EDA, perbaikan split, reproduksi KNN/NB | Baseline metrics |
| 3 | Training MLP, tuning hyperparameter | Model + kurva training |
| 4 | Evaluasi CV, uji statistik, XAI | Tabel & gambar hasil |
| 5 | FastAPI + tests | API berjalan |
| 6 | Integrasi frontend (klasifikasi, evaluasi, model DL) | Web terintegrasi |
| 7 | Black-box & usability testing | Hasil SUS |
| 8 | Penulisan skripsi, revisi, demo | Draft lengkap |

Jika waktu terbatas, **MVP 3–4 minggu**:

1. Training MLP di Python.
2. Inference via API sederhana atau ONNX.
3. Kartu MLP di halaman klasifikasi.
4. Metrik MLP di halaman evaluasi.
5. Perbandingan 3 model.

XAI, migrasi database, dan usability testing bisa menjadi tahap berikutnya.

---

## 8. Risiko dan mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Dataset sintetis | Klaim klinis lemah | Kumpulkan data riil atau nyatakan sebagai simulasi |
| Data kecil (500) | Overfit, MLP kalah | Arsitektur kecil, dropout, early stopping, CV |
| Class imbalance | Recall rendah | Class weight, PR-AUC, threshold tuning |
| Data leakage | Hasil terlalu optimistis | Split stratified, scaler di dalam fold, split per pasien |
| Label tidak valid | Kesimpulan salah | Protocol labeling jelas, validasi dokter |
| Scope creep | Tidak selesai | MVP dahulu, fitur tambahan setelah inti selesai |
| Backend sulit di-deploy | Demo gagal | Docker, fallback ONNX, uji offline |
| Model black-box | Kurang dipercaya | XAI + disclaimer + penjelasan batasan |

---

## 9. Deliverables

- [ ] Dataset final + dokumentasi sumber & label.
- [ ] Notebook EDA.
- [ ] Script training & evaluasi.
- [ ] Artefak model + scaler + metrics + history.
- [ ] API FastAPI + unit tests.
- [ ] Frontend terintegrasi (3 model + XAI).
- [ ] Halaman Model DL.
- [ ] Tabel perbandingan + confusion matrix + ROC.
- [ ] Hasil uji statistik.
- [ ] Hasil SUS/black-box testing.
- [ ] Draft skripsi.

---

## 10. Pemetaan ke bab skripsi

| Bab | Isi |
|---|---|
| Bab 1 | Latar belakang GERD, gap deteksi dini, tujuan, manfaat, batasan |
| Bab 2 | GERD & GERDQ, KNN, Naive Bayes, MLP, XAI, penelitian terdahulu |
| Bab 3 | Metode (CRISP-DM), dataset, preprocessing, arsitektur, evaluasi, rancangan sistem |
| Bab 4 | Hasil EDA, training, metrik, implementasi web, pengujian |
| Bab 5 | Kesimpulan, keterbatasan, saran (IndoBERT/citra endoskopi) |

---

## 11. Referensi yang perlu dicari (jangan dikarang)

- Epidemiologi dan kriteria GERD/GERDQ.
- KNN/Naive Bayes untuk klasifikasi GERD.
- MLP/deep learning untuk data tabular medis.
- SHAP, Captum, explainable AI di bidang kesehatan.
- IndoBERT (jika memilih opsi B).
- CNN untuk citra endoskopi (jika memilih opsi C).
- CRISP-DM dan System Usability Scale.

Gunakan Google Scholar, Scopus, PubMed, dan SINTA. Catat DOI dan tahun terbit.

---

## 12. Keputusan yang perlu diambil

1. Apakah data 500 baris ini data riil, data publik, atau sintetis?
2. Apakah tersedia akses data RS/klinik atau citra endoskopi?
3. Apakah boleh menambah backend Python, atau aplikasi harus tetap static?
4. Fokus skripsi: perbandingan performa, implementasi DL, atau XAI/keputusan
   klinis?
5. Berapa lama waktu pengerjaan yang tersedia?
