import { useState } from "react";
import { Link } from "react-router-dom";
import { dataset } from "../data/dataset";
import { knnPredict } from "../algorithms/knn";
import { trainNaiveBayes, naiveBayesPredict } from "../algorithms/naiveBayes";
import { addHistory, getPatients, getUser } from "../utils/storage";
import "../styles/common.css";
import "./Classification.css";

const symptoms = [
  ["heartburn", "Heartburn"],
  ["regurgitation", "Regurgitasi"],
  ["epigastricPain", "Nyeri ulu hati"],
  ["nausea", "Mual"],
  ["dysphagia", "Kesulitan menelan"],
  ["nightSymptoms", "Gejala saat malam"],
  ["bloating", "Kembung"],
  ["belching", "Sering bersendawa"],
  ["chestPain", "Nyeri dada"],
];

const recommendation = (label) =>
  label === "GERD"
    ? "Gejala mengarah ke GERD. Disarankan melakukan pemeriksaan lebih lanjut (misalnya endoskopi atau terapi PPI) kepada dokter."
    : "Gejala belum mengarah kuat ke GERD. Tetap perhatikan pola gejala dan konsultasikan bila keluhan berulang.";

function Classification() {
  const [form, setForm] = useState({
    age: 30,
    heartburn: 0,
    regurgitation: 0,
    epigastricPain: 0,
    nausea: 0,
    dysphagia: 0,
    nightSymptoms: 0,
    bloating: 0,
    belching: 0,
    chestPain: 0,
  });

  const [result, setResult] = useState(null);
  const [patientId, setPatientId] = useState("");
  const [k, setK] = useState(3);
  const patients = getPatients();
  const user = getUser();

  const handleChange = (feature, value) => {
    setForm({ ...form, [feature]: Number(value) });
  };

  const classify = () => {
    const knn = knnPredict(dataset, form, k);
    const model = trainNaiveBayes(dataset);
    const nb = naiveBayesPredict(model, form);

    const patient = patients.find((p) => String(p.id) === String(patientId));
    addHistory({
      date: new Date().toLocaleString("id-ID"),
      patient: patient ? patient.name : "-",
      officer: user ? `${user.name} (${user.role})` : "-",
      age: form.age,
      knn: knn.prediction,
      nb: nb.prediction,
    });

    setResult({ knn, nb, patient: patient ? patient.name : "-" });
  };

  return (
    <div className="classification-page">
      <h1>Klasifikasi GERD</h1>
      <p>Masukkan data gejala untuk menjalankan KNN dan Naive Bayes.</p>

      <div className="form-card">
        <label>Pasien</label>
        <select
          className="patient-select"
          value={patientId}
          onChange={(e) => setPatientId(e.target.value)}
        >
          <option value="">— Tanpa pilih pasien —</option>
          {patients.map((p) => (
            <option key={p.id} value={p.id}>{p.name} ({p.age} th)</option>
          ))}
        </select>
        {patients.length === 0 && (
          <p className="hint">Belum ada pasien. <Link to="/patients">Tambahkan pasien</Link> terlebih dahulu.</p>
        )}

        <label>Usia</label>
        <input
          type="number"
          min="1"
          max="120"
          value={form.age}
          onChange={(e) => handleChange("age", e.target.value)}
        />

        <label>Nilai K (KNN)</label>
        <select
          className="patient-select"
          value={k}
          onChange={(e) => setK(Number(e.target.value))}
        >
          <option value="1">K = 1</option>
          <option value="3">K = 3</option>
          <option value="5">K = 5</option>
          <option value="7">K = 7</option>
        </select>

        {symptoms.map(([key, label]) => (
          <div className="symptom" key={key}>
            <span>{label}</span>
            <select
              value={form[key]}
              onChange={(e) => handleChange(key, e.target.value)}
            >
              <option value="0">Tidak</option>
              <option value="1">Ya</option>
            </select>
          </div>
        ))}

        <button className="classify-button" onClick={classify}>
          Klasifikasikan
        </button>
      </div>

      {result && (
        <>
          <div className="result-grid">
            <div className="result-card">
              <h2>KNN (K = {result.knn.k})</h2>
              <strong className={result.knn.prediction === "GERD" ? "result-gerd" : "result-normal"}>
                {result.knn.prediction}
              </strong>
              <p>Kepercayaan: {(result.knn.confidence * 100).toFixed(0)}%</p>
              <div className="vote-bar">
                {Object.entries(result.knn.votes).map(([label, v]) => (
                  <span key={label}>{label}: {v} suara</span>
                ))}
              </div>
            </div>

            <div className="result-card">
              <h2>Naive Bayes</h2>
              <strong className={result.nb.prediction === "GERD" ? "result-gerd" : "result-normal"}>
                {result.nb.prediction}
              </strong>
              <p>Confidence:</p>
              {Object.entries(result.nb.confidence).map(([label, p]) => (
                <div className="confidence-row" key={label}>
                  <span>{label}</span>
                  <div className="confidence-track">
                    <div className="confidence-fill" style={{ width: `${(p * 100).toFixed(1)}%` }} />
                  </div>
                  <span>{(p * 100).toFixed(1)}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="result-summary">
            <h3>Rekomendasi</h3>
            <p>{recommendation(result.knn.prediction)}</p>
            <p style={{ marginTop: 6, fontSize: 12, color: "#84908c" }}>
              Catatan: Hasil ini bukan diagnosis medis. Selalu konsultasikan dengan tenaga kesehatan.
            </p>
            <button className="print-btn" onClick={() => window.print()}>
              Cetak Hasil
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Classification;
