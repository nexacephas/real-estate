import { motion } from "framer-motion";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">

        {/* LEFT CONTENT */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        >
          <span className="hero-badge">Premium Home Rentals</span>

          <h1>
            Discover Luxury <br />
            Homes Tailored <span className="text-gold">For You</span>
          </h1>

          <p>
            Explore hand-picked rental homes in prime locations.
            Designed for comfort, elegance, and modern living.
          </p>

          <div className="hero-actions">
            <button className="btn btn-primary">Explore Listings</button>
            <button className="btn btn-secondary">Learn More</button>
          </div>

          {/* SEARCH BAR */}
          <div className="hero-search">
            <input type="text" placeholder="Location" />
            <select>
              <option>Property Type</option>
              <option>Apartment</option>
              <option>Villa</option>
              <option>Duplex</option>
            </select>
            <button className="btn btn-primary">Search</button>
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
            alt="Luxury Home"
            className="img-cover"
          />
        </motion.div>

      </div>
    </section>
  );
}
