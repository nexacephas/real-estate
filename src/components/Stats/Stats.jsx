import { motion } from "framer-motion";
import CountUp from "react-countup";
import {
  FaHome,
  FaUsers,
  FaMapMarkedAlt,
  FaStar,
} from "react-icons/fa";
import "./Stats.css";

const stats = [
  {
    id: 1,
    icon: <FaHome />,
    value: 1200,
    suffix: "+",
    label: "Luxury Homes",
  },
  {
    id: 2,
    icon: <FaUsers />,
    value: 850,
    suffix: "+",
    label: "Happy Clients",
  },
  {
    id: 3,
    icon: <FaMapMarkedAlt />,
    value: 35,
    suffix: "",
    label: "Prime Locations",
  },
  {
    id: 4,
    icon: <FaStar />,
    value: 4.9,
    decimals: 1,
    suffix: "/5",
    label: "Average Rating",
  },
];

export default function Stats() {
  return (
    <section className="section stats-section">
      <div className="container">

        {/* HEADER */}
        <motion.div
          className="stats-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-badge">Our Impact</span>
          <h2>Numbers That Speak Excellence</h2>
          <p>Trusted by clients across premium locations.</p>
        </motion.div>

        {/* GRID */}
        <div className="stats-grid">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.id}
              className="stat-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <div className="stat-icon">{stat.icon}</div>

              <h3 className="stat-value">
                <CountUp
                  end={stat.value}
                  duration={2.5}
                  decimals={stat.decimals || 0}
                  enableScrollSpy
                  scrollSpyOnce
                />
                {stat.suffix}
              </h3>

              <p className="stat-label">{stat.label}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
