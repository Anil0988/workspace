import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav>
      <h2>Voting App</h2>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/add">Add Candidate</Link></li>
        <li><Link to="/list">Candidate List</Link></li>
      </ul>
    </nav>
  );
}
