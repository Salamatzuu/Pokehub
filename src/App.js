import './App.css';
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import PokeCards from './components/PokeCards';
import Packs from './components/Packs';
import LearnToPlay from './components/LearnToPlay';
import Footer from './components/Footer';
import ContactForm from './components/ContactForm';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      let currentSection = 'home';

      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 120) {
          currentSection = section.id;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--color-bg)" }}>
      <Navbar onNavClick={scrollToSection} activeSection={activeSection} />
      <LandingPage />
      <PokeCards />
      <Packs />
      <LearnToPlay />
      <section id="contact" className="py-12 sm:py-16 md:py-20 flex flex-col items-center px-4" style={{ background: "var(--color-tertiary)" }}>
        <ContactForm />
      </section>
      <Footer />
    </div>
  );
}

export default App;