import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import "./Navbar.css";

export default function Navbar() {
  return (
    <motion.header
      className="navbar-wrapper"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
    >
      <nav className="navbar">
        {/* Logo */}
        <div className="navbar-logo">
          <span className="logo-mark">Lux</span>Rent
        </div>

        {/* Links */}
        <ul className="navbar-links">
          <li>
            <NavLink to="/" className="nav-link">Home</NavLink>
          </li>
          <li>
            <NavLink to="/listings" className="nav-link">Listings</NavLink>
          </li>
          <li>
            <NavLink to="/favorites" className="nav-link">Favorites</NavLink>
          </li>
        </ul>

        {/* CTA */}
        <button className="btn btn-primary navbar-btn">
          Browse Homes
        </button>
      </nav>
    </motion.header>
  );
}
