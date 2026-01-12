import { useState, useEffect } from "react";
import { FaInstagram, FaTwitter, FaLinkedin, FaMapMarkerAlt, FaWhatsapp, FaPhoneAlt, FaChevronUp } from "react-icons/fa";
import "./Footer.css";

export default function Footer() {
  const [showScroll, setShowScroll] = useState(false);

  // Scroll-to-top logic
  useEffect(() => {
    const handleScroll = () => setShowScroll(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="footer">

      {/* =========================
          Newsletter
      ========================== */}
      <section className="newsletter-section">
        <div className="newsletter-card">
          <h3>Subscribe to Our Newsletter</h3>
          <p>Get the latest luxury listings and updates directly to your inbox.</p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter your email" required />
            <button className="btn btn-primary" type="submit">Subscribe</button>
          </form>
        </div>
      </section>

      {/* =========================
          Footer Main
      ========================== */}
      <div className="container footer-grid">

        {/* BRAND */}
        <div className="footer-brand">
          <h3><span>Lux</span>Rent</h3>
          <p>Premium home rentals in carefully selected locations. Experience comfort, elegance, and peace of mind.</p>
        </div>

        {/* LINKS */}
        <div className="footer-links">
          <h4>Explore</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/listings">Listings</a></li>
            <li><a href="/favorites">Favorites</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* LOCATIONS */}
        <div className="footer-links">
          <h4>Locations</h4>
          <ul>
            <li><FaMapMarkerAlt /> Lekki</li>
            <li><FaMapMarkerAlt /> Victoria Island</li>
            <li><FaMapMarkerAlt /> Ikeja</li>
            <li><FaMapMarkerAlt /> Ikoyi</li>
          </ul>
        </div>

        {/* SOCIAL */}
        <div className="footer-social">
          <h4>Connect</h4>
          <div className="social-icons">
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaLinkedin /></a>
          </div>
        </div>

      </div>

      {/* =========================
          Bottom Bar
      ========================== */}
      <div className="footer-bottom">
        © {new Date().getFullYear()} LuxRent. All rights reserved.
      </div>

      {/* =========================
          Floating WhatsApp / Call Buttons
      ========================== */}
      <div className="floating-buttons">
        <a
          href="https://wa.me/2348012345678"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-float whatsapp"
          aria-label="Chat on WhatsApp"
        >
          <FaWhatsapp />
        </a>
        <a
          href="tel:+2348012345678"
          className="btn-float call"
          aria-label="Call Us"
        >
          <FaPhoneAlt />
        </a>
      </div>

      {/* =========================
          Scroll-to-Top Button
      ========================== */}
      {showScroll && (
        <button className="scroll-top" onClick={scrollToTop} aria-label="Scroll to top">
          <FaChevronUp />
        </button>
      )}

    </footer>
  );
}
