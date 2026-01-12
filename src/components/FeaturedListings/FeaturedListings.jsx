import { motion } from "framer-motion";
import { FaBed, FaBath, FaMapMarkerAlt } from "react-icons/fa";
import "./FeaturedListings.css";

const listings = [
  {
    id: 1,
    title: "Modern Villa in Lekki",
    location: "Lekki Phase 1",
    price: "₦2,500,000 / year",
    beds: 4,
    baths: 3,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
  },
  {
    id: 2,
    title: "Luxury Apartment Ikoyi",
    location: "Ikoyi, Lagos",
    price: "₦3,200,000 / year",
    beds: 3,
    baths: 3,
    image:
      "https://images.unsplash.com/photo-1605276373954-0c4a0dac5b12",
  },
  {
    id: 3,
    title: "Elegant Duplex",
    location: "Ajah, Lagos",
    price: "₦2,800,000 / year",
    beds: 4,
    baths: 4,
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811",
  },
];

export default function FeaturedListings() {
  return (
    <section className="section featured">
      <div className="container">

        {/* HEADER */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">Featured</span>
          <h2>Handpicked Luxury Homes</h2>
          <p>Explore our most exclusive rental listings.</p>
        </motion.div>

        {/* GRID */}
        <div className="listings-grid">
          {listings.map((home, i) => (
            <motion.article
              key={home.id}
              className="listing-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              {/* IMAGE */}
              <div className="listing-image">
                <img src={home.image} alt={home.title} />
                <span className="listing-badge">Featured</span>
                <span className="listing-price">{home.price}</span>
              </div>

              {/* CONTENT */}
              <div className="listing-content">
                <h3>{home.title}</h3>
                <p className="listing-location">
                  <FaMapMarkerAlt /> {home.location}
                </p>

                <div className="listing-meta">
                  <span><FaBed /> {home.beds} Beds</span>
                  <span><FaBath /> {home.baths} Baths</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
