import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import "./Testimonials.css";

const testimonials = [
  {
    name: "Adebayo Johnson",
    role: "Tenant, Lekki",
    quote:
      "LuxRent made finding my apartment effortless. Every listing felt premium and well-curated.",
    avatar: "https://i.pravatar.cc/100?img=12",
    rating: 5,
  },
  {
    name: "Chioma Okeke",
    role: "Property Owner",
    quote:
      "Their platform attracts quality tenants. Professional, transparent, and efficient.",
    avatar: "https://i.pravatar.cc/100?img=32",
    rating: 5,
  },
  {
    name: "Daniel Williams",
    role: "Tenant, Ikoyi",
    quote:
      "From search to inspection, everything felt seamless. Truly a luxury experience.",
    avatar: "https://i.pravatar.cc/100?img=45",
    rating: 4,
  },
];

export default function Testimonials() {
  return (
    <section className="section testimonials-section">
      <div className="container">

        {/* HEADER */}
        <motion.div
          className="testimonials-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-badge">Testimonials</span>
          <h2>What Our Clients Say</h2>
          <p>Trusted by tenants and property owners alike.</p>
        </motion.div>

        {/* GRID */}
        <div className="testimonials-grid">
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              className="testimonial-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <p className="testimonial-quote">“{item.quote}”</p>

              <div className="testimonial-footer">
                <div className="testimonial-user">
                  <img src={item.avatar} alt={item.name} />
                  <div>
                    <h4>{item.name}</h4>
                    <span>{item.role}</span>
                  </div>
                </div>

                <div className="testimonial-rating">
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <FaStar key={idx} />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
