import * as React from 'react';
import './index.css';

export default function NavBar({ title }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <div className="navbar-brand d-flex align-items-center">
          <img
            src="https://i.ibb.co/6vYxk8n/logo.png"
            style={{ width: '40px', height: '40px', objectFit: 'contain' }}
            alt="Capital Cortex Logo"
          />
          <span className="brand-name mx-2">Capital Cortex</span>
        </div>
        <div className="nav-title">{title}</div>
      </div>
    </nav>
  );
}
