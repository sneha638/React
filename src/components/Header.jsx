import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';

export default function Header({ title, name }) {
  const navigate = useNavigate();

  const handleClick = () => {
    alert('hi');
  };

  return (
    <header className="header">
      <h1 onClick={handleClick}>{title} - {name}</h1>
          <p>Header</p>
      <nav>
        <button onClick={() => navigate('/')}>Home</button>
        <button onClick={() => navigate('/about')}>About</button>
        <button onClick={() => navigate('/contact')}>Contact</button>
      </nav>
    </header>
  );
}