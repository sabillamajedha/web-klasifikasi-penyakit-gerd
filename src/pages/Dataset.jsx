import { useMemo, useState } from "react";
import { dataset } from "../data/dataset";
import { downloadCSV } from "../utils/csv";
import "../styles/common.css";
import "./Dataset.css";

const PAGE_SIZE = 15;

function DatasetPage() {
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return dataset.filter((d) => {
      const matchLabel = filter === "ALL" || d.label === filter;
      const matchSearch = search === "" || String(d.age).includes(search);
      return matchLabel && matchSearch;
    });
  }, [filter, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const rows = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  return (
    <div className="dataset-page">
      <h1>Dataset</h1>
      <p>{filtered.length} dari {dataset.length} data ditampilkan.</p>

      <div className="dataset-toolbar">
        <select value={filter} onChange={(e) => { setFilter(e.target.value); setPage(1); }}>
          <option value="ALL">Semua Label</option>
          <option value="GERD">GERD</option>
          <option value="NON-GERD">NON-GERD</option>
        </select>
        <input
          type="text"
          placeholder="Cari usia..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        />
        <button className="export-btn-dataset" onClick={() => downloadCSV("dataset-gerd.csv", filtered)}>
          Export CSV
        </button>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Usia</th>
            <th>Heartburn</th>
            <th>Regurgitasi</th>
            <th>Nyeri Ulu Hati</th>
            <th>Mual</th>
            <th>Disfagia</th>
            <th>Gejala Malam</th>
            <th>Kembung</th>
            <th>Bersendawa</th>
            <th>Nyeri Dada</th>
            <th>Label</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              <td>{(current - 1) * PAGE_SIZE + i + 1}</td>
              <td>{row.age}</td>
              <td>{row.heartburn}</td>
              <td>{row.regurgitation}</td>
              <td>{row.epigastricPain}</td>
              <td>{row.nausea}</td>
              <td>{row.dysphagia}</td>
              <td>{row.nightSymptoms}</td>
              <td>{row.bloating}</td>
              <td>{row.belching}</td>
              <td>{row.chestPain}</td>
              <td>
                <span className={row.label === "GERD" ? "badge badge-warning" : "badge badge-success"}>
                  {row.label}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button disabled={current === 1} onClick={() => setPage(current - 1)}>Sebelumnya</button>
        <span>Halaman {current} / {totalPages}</span>
        <button disabled={current === totalPages} onClick={() => setPage(current + 1)}>Berikutnya</button>
      </div>
    </div>
  );
}

export default DatasetPage;
