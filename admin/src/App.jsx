import { useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Sidebar from "./components/Sidebar/Sidebar";
import AdminLogin from "./components/AdminLogin/AdminLogin";
import { Routes, Route } from "react-router-dom";
import List from "./pages/List/List";
import Add from "./pages/Add/Add";
import Order from "./pages/Orders/Order";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  const url = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";
  const [token, setToken] = useState(() => {
    const saved = localStorage.getItem("adminToken");
    return saved && saved !== "undefined" && saved !== "null" ? saved : "";
  });

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    setToken("");
  };

  return (
    <div>
      <ToastContainer />
      {!token ? (
        <AdminLogin url={url} setToken={setToken} />
      ) : (
        <>
          <Navbar onLogout={handleLogout} />
          <hr />
          <div className="app-content">
            <Sidebar />
            <Routes>
              <Route path="/" element={<List url={url} token={token} onUnauthorized={handleLogout} />} />
              <Route path="/add" element={<Add url={url} token={token} onUnauthorized={handleLogout} />} />
              <Route path="/list" element={<List url={url} token={token} onUnauthorized={handleLogout} />} />
              <Route path="/orders" element={<Order url={url} token={token} onUnauthorized={handleLogout} />} />
            </Routes>
          </div>
        </>
      )}
    </div>
  )
}

export default App
