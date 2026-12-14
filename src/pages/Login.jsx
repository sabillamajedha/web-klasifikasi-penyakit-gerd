import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { saveUser, getUser } from "../utils/storage";
import "./Login.css";

function Login() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("Dokter");
  const navigate = useNavigate();

  if (getUser()) {
    return <Navigate to="/" replace />;
  }

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    saveUser({ name: name.trim(), role, loginAt: new Date().toISOString() });
    navigate("/");
  };

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={submit}>
        <span className="login-brand">GERDClass</span>
        <h1>Masuk Sistem</h1>
        <p>Masukkan data petugas untuk mengakses sistem klasifikasi GERD.</p>

        <label>Nama Petugas</label>
        <input
          type="text"
          value={name}
          placeholder="dr. ..."
          onChange={(e) => setName(e.target.value)}
        />

        <label>Peran</label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option>Dokter</option>
          <option>Perawat</option>
          <option>Admin</option>
        </select>

        <button className="classify-button" type="submit">Masuk</button>
      </form>
    </div>
  );
}

export default Login;
