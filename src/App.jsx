import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './sections/About';
import Rooms from './sections/Rooms';
import Facilities from './sections/Facilities';
import WhyChooseUs from './sections/WhyChooseUs';
import Gallery from './components/Gallery';
import Location from './sections/Location';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

export default function App() {
  const [selectedRoomEnquiry, setSelectedRoomEnquiry] = useState('');

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-ivory text-charcoal">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-navy focus:px-4 focus:py-2 focus:text-xs focus:tracking-widest focus:uppercase focus:text-gold-light"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <Hero />
          <About />
          <Rooms onEnquireRoom={setSelectedRoomEnquiry} />
          <Facilities />
          <WhyChooseUs />
          <Gallery />
          <Location />
          <Contact prefillRoom={selectedRoomEnquiry} />
        </main>

        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  );
}
