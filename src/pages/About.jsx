import "./About.css";

function About() {
  return (
    <div className="about-page">
      <h1>Tentang GERDClass</h1>
      <p>
        GERDClass adalah sistem pendukung keputusan untuk mengklasifikasi
        potensi penyakit GERD (Gastroesophageal Reflux Disease) berdasarkan
        gejala pasien.
      </p>

      <div className="about-grid">
        <div className="about-card">
          <h3>Apa itu GERD?</h3>
          <p>
            GERD adalah kondisi naiknya asam lambung ke kerongkongan yang
            berulang, ditandai gejala seperti nyeri ulu hati, regurgitasi,
            mual, dan kesulitan menelan. Deteksi dini penting untuk mencegah
            komplikasi seperti esofagitis.
          </p>
        </div>

        <div className="about-card">
          <h3>K-Nearest Neighbor</h3>
          <p>
            KNN mengklasifikasi data uji berdasarkan mayoritas label dari K
            data terdekat menggunakan jarak Euclidean. Dalam sistem ini fitur
            dinormalisasi (min-max) agar usia tidak mendominasi perhitungan
            jarak. Nilai K = 3 digunakan sebagai titik keseimbangan bias dan
            varians.
          </p>
        </div>

        <div className="about-card">
          <h3>Naive Bayes</h3>
          <p>
            Naive Bayes menghitung probabilitas tiap kelas berdasarkan setiap
            fitur dengan asumsi antar fitur saling bebas. Laplace smoothing
            digunakan agar fitur yang jarang muncul tidak menghasilkan
            probabilitas nol.
          </p>
        </div>

        <div className="about-card">
          <h3>Evaluasi</h3>
          <p>
            Performa diukur dengan akurasi, presisi, recall, dan F1-Score
            menggunakan pembagian data 80% latih dan 20% uji. Matriks
            confusion menampilkan jumlah prediksi benar dan salah per kelas.
          </p>
        </div>
      </div>

      <div className="disclaimer">
        <h3>Disclaimer</h3>
        <p>
          Hasil klasifikasi pada situs ini hanya untuk keperluan edukasi dan
          penelitian, bukan pengganti diagnosis medis profesional.
        </p>
      </div>
    </div>
  );
}

export default About;
