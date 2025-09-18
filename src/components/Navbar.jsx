import React, { useState } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const links = ["Home", "Products", "About", "Contact"];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo">TrainingHub</div>

        {/* Desktop Links */}
        <div className={`nav-links ${isOpen ? "open" : ""}`}>
          {links.map((link, i) => (
            <a key={i} href="#" className="nav-link">{link}</a>
          ))}
        </div>

        {/* Admin */}
        <div className="admin">
          <div className="avatar">A</div>
          <span>Admin</span>
        </div>

        {/* Hamburger */}
        <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? "X" : "≡"}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
