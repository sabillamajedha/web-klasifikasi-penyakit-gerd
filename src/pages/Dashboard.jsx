import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { dataset } from "../data/dataset";
import { knnPredict } from "../algorithms/knn";
import { trainNaiveBayes, naiveBayesPredict } from "../algorithms/naiveBayes";
import { evaluate } from "../algorithms/metrics";
import { getHistory, getPatients } from "../utils/storage";
import "../styles/common.css";
import "./Dashboard.css";

const COLORS = ["#d97706", "#087f72"];

function Dashboard() {
  const stats = useMemo(() => {
    const gerdCount = dataset.filter((d) => d.label === "GERD").length;
    const knnEval = evaluate(dataset, (train, test) =>
      test.map((t) => knnPredict(train, t, 3).prediction)
    );
    const nbEval = evaluate(dataset, (train, test) => {
      const model = trainNaiveBayes(train);
      return test.map((t) => naiveBayesPredict(model, t).prediction);
    });
    return {
      total: dataset.length,
      gerdCount,
      nonGerd: dataset.length - gerdCount,
      knnAcc: (knnEval.metrics.accuracy * 100).toFixed(1),
      nbAcc: (nbEval.metrics.accuracy * 100).toFixed(1),
      patients: getPatients().length,
      classifications: getHistory().length,
    };
  }, []);

  const pieData = [
    { name: "GERD", value: stats.gerdCount },
    { name: "NON-GERD", value: stats.nonGerd },
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <span>GERDClass</span>
        <h1>Sistem Klasifikasi GERD</h1>
        <p>
          Sistem klasifikasi berbasis algoritma K-Nearest Neighbor dan Naive
          Bayes untuk membantu deteksi dini penyakit GERD.
        </p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span>Total Dataset</span>
          <h2>{stats.total}</h2>
        </div>
        <div className="stat-card">
          <span>Kasus GERD</span>
          <h2>{stats.gerdCount}</h2>
        </div>
        <div className="stat-card">
          <span>Akurasi KNN</span>
          <h2>{stats.knnAcc}%</h2>
        </div>
        <div className="stat-card">
          <span>Akurasi Naive Bayes</span>
          <h2>{stats.nbAcc}%</h2>
        </div>
      </div>

      <div className="dashboard-charts">
        <div className="chart-card">
          <h3>Distribusi Label Dataset</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label
              >
                {pieData.map((entry, i) => (
                  <Cell key={entry.name} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="quick-stats">
          <div className="stat-card">
            <span>Pasien Terdaftar</span>
            <h2>{stats.patients}</h2>
          </div>
          <div className="stat-card">
            <span>Klasifikasi Tercatat</span>
            <h2>{stats.classifications}</h2>
          </div>
          <Link to="/classification" className="classify-button" style={{ display: "inline-flex", width: "100%" }}>
            Mulai Klasifikasi
          </Link>
        </div>
      </div>

      <div className="feature-grid">
        <Link to="/classification" className="feature-card">
          <h3>Klasifikasi</h3>
          <p>Uji gejala pasien dengan KNN dan Naive Bayes secara bersamaan.</p>
        </Link>
        <Link to="/evaluation" className="feature-card">
          <h3>Evaluasi Model</h3>
          <p>Bandingkan akurasi, presisi, recall, dan F1 kedua algoritma.</p>
        </Link>
        <Link to="/dataset" className="feature-card">
          <h3>Dataset</h3>
          <p>Jelajahi 500 data latih yang digunakan untuk pengujian model.</p>
        </Link>
        <Link to="/patients" className="feature-card">
          <h3>Pasien</h3>
          <p>Kelola data pasien rumah sakit untuk kebutuhan klasifikasi.</p>
        </Link>
        <Link to="/history" className="feature-card">
          <h3>Riwayat</h3>
          <p>Lihat kembali semua hasil klasifikasi yang pernah dilakukan.</p>
        </Link>
        <Link to="/about" className="feature-card">
          <h3>Tentang</h3>
          <p>Pelajari penjelasan GERD dan cara kerja kedua algoritma.</p>
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;
