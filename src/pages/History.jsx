import { getHistory, saveHistory } from "../utils/storage";
import { downloadCSV } from "../utils/csv";
import "../styles/common.css";
import "./History.css";

function HistoryPage() {
  const history = getHistory();

  const clear = () => {
    if (confirm("Hapus semua riwayat klasifikasi?")) {
      saveHistory([]);
      window.location.reload();
    }
  };

  return (
    <div className="history-page">
      <h1>Riwayat Klasifikasi</h1>
      <p>{history.length} hasil klasifikasi tercatat.</p>

      {history.length > 0 && (
        <div style={{ display: "flex", gap: 10, marginTop: 15 }}>
          <button className="delete-btn" style={{ marginTop: 0 }} onClick={clear}>
            Bersihkan Riwayat
          </button>
          <button className="export-btn" style={{ marginTop: 0 }} onClick={() => downloadCSV("riwayat-klasifikasi.csv", history)}>
            Export CSV
          </button>
        </div>
      )}

      <table className="data-table">
        <thead>
          <tr>
            <th>Waktu</th>
            <th>Pasien</th>
            <th>Petugas</th>
            <th>Usia</th>
            <th>KNN</th>
            <th>Naive Bayes</th>
          </tr>
        </thead>
        <tbody>
          {history.map((h, i) => (
            <tr key={i}>
              <td>{h.date}</td>
              <td>{h.patient || "-"}</td>
              <td>{h.officer || "-"}</td>
              <td>{h.age}</td>
              <td><span className={h.knn === "GERD" ? "badge badge-warning" : "badge badge-success"}>{h.knn}</span></td>
              <td><span className={h.nb === "GERD" ? "badge badge-warning" : "badge badge-success"}>{h.nb}</span></td>
            </tr>
          ))}
          {history.length === 0 && (
            <tr><td colSpan="6" style={{ textAlign: "center" }}>Belum ada riwayat klasifikasi.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default HistoryPage;
