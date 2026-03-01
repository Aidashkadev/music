// src/components/Header.jsx
import { Link } from "react-router-dom";
import "./header.css";

export default function Header() {
  return (
    <header className="header">
      <h1>SoundWave 🎵</h1>
      <nav>
        <ul className="nav-list">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/songs">Songs</Link></li>
          <li><Link to="/add">Add Song</Link></li>
        </ul>
      </nav>
    </header>
  );
}