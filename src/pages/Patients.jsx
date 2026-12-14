import { useState } from "react";
import { getPatients, savePatients } from "../utils/storage";
import "../styles/common.css";
import "./Patients.css";

function Patients() {
  const [patients, setPatients] = useState(getPatients);
  const [form, setForm] = useState({ name: "", age: "", gender: "L", complaint: "" });

  const add = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.age) return;
    const next = [
      ...patients,
      { id: Date.now(), ...form, age: Number(form.age) },
    ];
    setPatients(next);
    savePatients(next);
    setForm({ name: "", age: "", gender: "L", complaint: "" });
  };

  const remove = (id) => {
    const next = patients.filter((p) => p.id !== id);
    setPatients(next);
    savePatients(next);
  };

  return (
    <div className="patients-page">
      <h1>Data Pasien</h1>
      <p>{patients.length} pasien terdaftar.</p>

      <form className="patient-form" onSubmit={add}>
        <input
          placeholder="Nama pasien"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          type="number"
          placeholder="Usia"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
        />
        <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>
          <option value="L">Laki-laki</option>
          <option value="P">Perempuan</option>
        </select>
        <input
          placeholder="Keluhan utama"
          value={form.complaint}
          onChange={(e) => setForm({ ...form, complaint: e.target.value })}
        />
        <button className="classify-button" type="submit" style={{ marginTop: 0 }}>
          Tambah Pasien
        </button>
      </form>

      <table className="data-table">
        <thead>
          <tr>
            <th>Nama</th>
            <th>Usia</th>
            <th>Jenis Kelamin</th>
            <th>Keluhan</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {patients.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.age}</td>
              <td>{p.gender === "L" ? "Laki-laki" : "Perempuan"}</td>
              <td>{p.complaint || "-"}</td>
              <td>
                <button className="delete-btn" onClick={() => remove(p.id)}>Hapus</button>
              </td>
            </tr>
          ))}
          {patients.length === 0 && (
            <tr><td colSpan="5" style={{ textAlign: "center" }}>Belum ada pasien.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Patients;
