import './index.css';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import AdvancedSearch from './components/AdvancedSearch/AdvancedSearch';
import FeaturedListings from './components/FeaturedListings/FeaturedListings';
import Stats from './components/Stats/Stats';
import HowItWorks from './components/HowItWorks/HowItWorks';
import WhyChooseUs from './components/WhyChooseUs/WhyChooseUs';
import Testimonials from './components/Testimonials/Testimonials';
import CTA from './components/CTA/CTA';
import Location from './components/Location/Location';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <>
      {/* =====================
          NAVIGATION
      ===================== */}
      <Navbar />

      {/* =====================
          HERO / INTRO
          - Big visual, headline, call-to-action
      ===================== */}
      <Hero />

      {/* =====================
          ADVANCED SEARCH / FILTERS
          - Let users filter by location, price, size, etc.
      ===================== */}
      <AdvancedSearch />

      {/* =====================
          FEATURED LISTINGS
          - Highlight top luxury homes
      ===================== */}
      <FeaturedListings />

      {/* =====================
          STATS / NUMBERS
          - Show credibility (Listings, Happy clients, Locations)
      ===================== */}
      <Stats />

      {/* =====================
          HOW IT WORKS
          - Step-by-step process to make it easy for users
      ===================== */}
      <HowItWorks />

      {/* =====================
          WHY CHOOSE US
          - Value proposition, trust, guarantees
      ===================== */}
      <WhyChooseUs />

      {/* =====================
          TESTIMONIALS / SOCIAL PROOF
          - Build trust and authority
      ===================== */}
      <Testimonials />

      {/* =====================
          CALL TO ACTION
          - Strong conversion, e.g., "Browse Homes" or "Contact Us"
      ===================== */}
      <CTA />

      {/* =====================
          LOCATION / MAP
          - Show property areas or offices
      ===================== */}
      <Location />

      {/* =====================
          FOOTER
          - Newsletter, floating buttons, scroll-to-top, site links
      ===================== */}
      <Footer />
    </>
  );
}

export default App;
