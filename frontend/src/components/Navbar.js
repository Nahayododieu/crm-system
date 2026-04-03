import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ token, user, onLogout }) {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">CRM System</Link>
      
      {/* Contact Us link - visible to everyone */}
      <Link to="/contact" className="contact-link">
        📞 Contact Us
      </Link>
      
      {token && (
        <ul className="navbar-nav">
          <li className="nav-item"><Link to="/leads">Leads</Link></li>
          <li className="nav-item"><Link to="/leads/new">Add Lead</Link></li>
          <li className="nav-item">
            <span style={{ marginRight: '10px', color: '#667eea' }}>
              Welcome, {user?.username} 
              {user?.role === 'admin' && <span style={{ marginLeft: '5px', fontSize: '12px', background: '#28a745', color: 'white', padding: '2px 8px', borderRadius: '20px' }}>ADMIN</span>}
            </span>
          </li>
          <li className="nav-item"><button onClick={onLogout} className="btn-logout">Logout</button></li>
        </ul>
      )}
    </nav>
  );
}

export default Navbar;