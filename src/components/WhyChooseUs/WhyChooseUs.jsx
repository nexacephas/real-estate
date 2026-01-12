import { motion } from "framer-motion";
import {
  FaCrown,
  FaShieldAlt,
  FaHandshake,
  FaClock,
} from "react-icons/fa";
import "./WhyChooseUs.css";

const features = [
  {
    icon: <FaCrown />,
    title: "Premium Listings",
    desc: "Only hand-selected luxury homes in top locations.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Trusted & Secure",
    desc: "Verified properties with transparent rental terms.",
  },
  {
    icon: <FaHandshake />,
    title: "Personalized Support",
    desc: "Dedicated agents guiding you at every step.",
  },
  {
    icon: <FaClock />,
    title: "Time Efficient",
    desc: "Find, compare, and book homes without stress.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section why-section">
      <div className="container why-grid">

        {/* LEFT CONTENT */}
        <motion.div
          className="why-content"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-badge">Why LuxRent</span>
          <h2>Experience Real Estate, Reimagined</h2>
          <p>
            We combine premium properties with personalized service
            to deliver a seamless rental experience designed around you.
          </p>

          <button className="btn btn-primary">
            Start Exploring
          </button>
        </motion.div>

        {/* RIGHT FEATURES */}
        <div className="why-features">
          {features.map((item, i) => (
            <motion.div
              key={i}
              className="why-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <div className="why-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
