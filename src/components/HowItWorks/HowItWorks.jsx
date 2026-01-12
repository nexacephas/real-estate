import { motion } from "framer-motion";
import {
  FaSearch,
  FaHeart,
  FaCalendarCheck,
} from "react-icons/fa";
import "./HowItWorks.css";

const steps = [
  {
    id: 1,
    icon: <FaSearch />,
    title: "Search & Discover",
    desc: "Browse handpicked luxury homes in prime locations.",
  },
  {
    id: 2,
    icon: <FaHeart />,
    title: "Save & Compare",
    desc: "Shortlist your favorites and compare features effortlessly.",
  },
  {
    id: 3,
    icon: <FaCalendarCheck />,
    title: "Book a Visit",
    desc: "Schedule inspections and move into your dream home.",
  },
];

export default function HowItWorks() {
  return (
    <section className="section how-section">
      <div className="container">

        {/* HEADER */}
        <motion.div
          className="how-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-badge">Simple Process</span>
          <h2>How It Works</h2>
          <p>Find and rent your ideal home in three easy steps.</p>
        </motion.div>

        {/* STEPS */}
        <div className="how-grid">
          {steps.map((step, i) => (
            <motion.div
              key={step.id}
              className="how-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
            >
              <span className="step-number">0{step.id}</span>
              <div className="how-icon">{step.icon}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
