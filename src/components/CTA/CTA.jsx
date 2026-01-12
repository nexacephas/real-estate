import { motion } from "framer-motion";
import "./CTA.css";

export default function CTA() {
  return (
    <section className="cta-section">
      <motion.div
        className="cta-card"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2>Find Your Perfect Home Today</h2>
        <p>
          Explore handpicked luxury apartments and homes in prime locations —
          designed for comfort, elegance, and peace of mind.
        </p>

        <div className="cta-actions">
          <button className="btn btn-primary">Browse Listings</button>
          <button className="btn btn-outline">Contact an Agent</button>
        </div>
      </motion.div>
    </section>
  );
}
