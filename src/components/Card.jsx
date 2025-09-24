import React from 'react';
import './Card.css';

export default function Card({ name, phone }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>{phone}</p>
    </div>
  );
}