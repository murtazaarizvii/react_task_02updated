import React from 'react';
import './Nav.css';

const Nav = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        Fintech<span className="dot">.</span>
      </div>
      <ul className="nav-links">
        <li>Platform</li>
        <li>Company</li>
        <li>Industries</li>
        <li>Resources</li>
      </ul>
      <div className="auth-buttons">
        <button className="sign-in">SIGN IN</button>
        <button className="sign-up">SIGN UP</button>
      </div>
    </nav>
  );
};

export default Nav;

