import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaShieldAlt, FaCity } from "react-icons/fa";
import "./Location.css";

export default function Location() {
  return (
    <section className="section location-section">
      <div className="container location-grid">

        {/* TEXT */}
        <motion.div
          className="location-content"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-badge">Locations</span>
          <h2>Prime Locations Across the City</h2>
          <p>
            Our properties are carefully selected in secure, accessible, and
            high-value neighborhoods.
          </p>

          <ul className="location-features">
            <li><FaMapMarkerAlt /> Central & Accessible Areas</li>
            <li><FaShieldAlt /> Safe & Secure Environments</li>
            <li><FaCity /> Close to Business & Lifestyle Hubs</li>
          </ul>
        </motion.div>

        {/* MAP */}
        <motion.div
          className="location-map"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <iframe
            title="Location Map"
            src="https://www.google.com/maps?q=Lekki,Lagos&output=embed"
            loading="lazy"
          />
        </motion.div>

      </div>
    </section>
  );
}
