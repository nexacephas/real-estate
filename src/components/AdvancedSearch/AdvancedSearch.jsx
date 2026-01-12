import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaHome, FaBed, FaFilter } from "react-icons/fa";
import "./AdvancedSearch.css";

export default function AdvancedSearch() {
  return (
    <section className="section search-section">
      <div className="container">

        {/* HEADER */}
        <motion.div
          className="search-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-badge">Find Your Home</span>
          <h2>Advanced Property Search</h2>
          <p>Refine your search to match your lifestyle.</p>
        </motion.div>

        {/* FILTER BAR */}
        <motion.div
          className="search-bar"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="search-field">
            <FaMapMarkerAlt />
            <input type="text" placeholder="Location" />
          </div>

          <div className="search-field">
            <FaHome />
            <select>
              <option>Property Type</option>
              <option>Apartment</option>
              <option>Duplex</option>
              <option>Villa</option>
            </select>
          </div>

          <div className="search-field">
            <FaBed />
            <select>
              <option>Bedrooms</option>
              <option>1+</option>
              <option>2+</option>
              <option>3+</option>
              <option>4+</option>
            </select>
          </div>

          <div className="search-field">
            <FaFilter />
            <select>
              <option>Max Budget</option>
              <option>₦1M</option>
              <option>₦2M</option>
              <option>₦3M</option>
              <option>₦5M+</option>
            </select>
          </div>

          <button className="btn btn-primary search-btn">
            Search
          </button>
        </motion.div>

        {/* QUICK FILTERS */}
        <div className="quick-filters">
          <span>Popular:</span>
          <button className="filter-chip">Luxury</button>
          <button className="filter-chip">Waterfront</button>
          <button className="filter-chip">Serviced</button>
          <button className="filter-chip">Furnished</button>
        </div>

      </div>
    </section>
  );
}
