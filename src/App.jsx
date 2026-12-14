import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Dashboard from "./pages/Dashboard";
import Classification from "./pages/Classification";
import Evaluation from "./pages/Evaluation";
import DatasetPage from "./pages/Dataset";
import About from "./pages/About";
import Login from "./pages/Login";
import Patients from "./pages/Patients";
import HistoryPage from "./pages/History";
import { getUser } from "./utils/storage";

function Protected({ children }) {
  return getUser() ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Protected><Dashboard /></Protected>} />
        <Route path="/classification" element={<Protected><Classification /></Protected>} />
        <Route path="/evaluation" element={<Protected><Evaluation /></Protected>} />
        <Route path="/dataset" element={<Protected><DatasetPage /></Protected>} />
        <Route path="/about" element={<Protected><About /></Protected>} />
        <Route path="/patients" element={<Protected><Patients /></Protected>} />
        <Route path="/history" element={<Protected><HistoryPage /></Protected>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
