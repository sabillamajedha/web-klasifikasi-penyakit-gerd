import { Link, NavLink, useNavigate } from "react-router-dom";
import { getUser, clearUser } from "../utils/storage";
import "./Navbar.css";

function Navbar() {
  const user = getUser();
  const navigate = useNavigate();

  const logout = () => {
    clearUser();
    navigate("/login");
  };

  return (
    <nav>
      <Link to="/" className="brand">GERDClass</Link>
      {user && (
        <>
          <NavLink to="/">Dashboard</NavLink>
          <NavLink to="/classification">Klasifikasi</NavLink>
          <NavLink to="/evaluation">Evaluasi</NavLink>
          <NavLink to="/dataset">Dataset</NavLink>
          <NavLink to="/patients">Pasien</NavLink>
          <NavLink to="/history">Riwayat</NavLink>
          <NavLink to="/about">Tentang</NavLink>
        </>
      )}
      {user ? (
        <span className="nav-user">
          {user.name} ({user.role})
          <button className="logout-btn" onClick={logout}>Keluar</button>
        </span>
      ) : (
        <NavLink to="/login">Masuk</NavLink>
      )}
    </nav>
  );
}

export default Navbar;
