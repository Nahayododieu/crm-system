import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Login from './components/Login';
import Register from './components/Register';
import LeadList from './components/LeadList';
import LeadForm from './components/LeadForm';
import Navbar from './components/Navbar';
import PublicContactForm from './components/PublicContactForm';  // ADD THIS LINE

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  }, [token]);

  const handleLogin = (token, user) => {
    setToken(token);
    setUser(user);
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  return (
    <Router>
      <div className="App">
        <Navbar token={token} user={user} onLogout={handleLogout} />
        <div className="container">
          <Routes>
            {/* Public routes - no authentication needed */}
            <Route path="/contact" element={<PublicContactForm />} />  {/* ADD THIS LINE */}
            
            {/* Auth routes */}
            <Route path="/login" element={!token ? <Login onLogin={handleLogin} /> : <Navigate to="/leads" />} />
            <Route path="/register" element={!token ? <Register onRegister={handleLogin} /> : <Navigate to="/leads" />} />
            
            {/* Protected routes - require authentication */}
            <Route path="/leads" element={token ? <LeadList token={token} user={user} /> : <Navigate to="/login" />} />
            <Route path="/leads/new" element={token ? <LeadForm token={token} /> : <Navigate to="/login" />} />
            
            {/* Default route */}
            <Route path="/" element={<Navigate to={token ? "/leads" : "/login"} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;