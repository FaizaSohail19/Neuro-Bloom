import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <Link to="/" className="header-brand">
        <span>Neuro Bloom</span>
      </Link>
      <nav className="header-nav">
        <Link to="/">Home</Link>
        <Link to="/anxiety-quiz">Anxiety Quiz</Link>
        <Link to="/mood-detector">Mood Detector</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup" className="nav-cta">Sign Up</Link>
        <Link to="/chat">AI Chat</Link>
      </nav>
    </header>
  );
};

export default Header;
