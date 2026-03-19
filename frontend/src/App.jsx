import React from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { ShieldAlert, History, BarChart3, Info } from 'lucide-react';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import HistoryPage from './pages/HistoryPage';
import About from './pages/About';
import './App.css';

function Navbar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar glass">
      <div className="container nav-content">
        <Link to="/" className="nav-logo">
          <ShieldAlert className="logo-icon" size={28} />
          <span className="logo-text">VeriText AI</span>
        </Link>
        <div className="nav-links">
          <Link to="/" className={`nav-link ${isActive('/')}`}>
            <span>Analyze</span>
          </Link>
          <Link to="/history" className={`nav-link ${isActive('/history')}`}>
            <History size={18} />
            <span>History</span>
          </Link>
          <Link to="/dashboard" className={`nav-link ${isActive('/dashboard')}`}>
            <BarChart3 size={18} />
            <span>Dashboard</span>
          </Link>
          <Link to="/about" className={`nav-link ${isActive('/about')}`}>
            <Info size={18} />
            <span>About</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="page-wrapper">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <footer className="footer">
          <div className="container">
            <p>© {new Date().getFullYear()} VeriText AI. Powered by Advanced ML.</p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
