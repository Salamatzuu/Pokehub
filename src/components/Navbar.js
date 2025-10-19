import React, { useState } from 'react';
import pokeball from '../assets/Logo/pokeball.jpg';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'pokecards', label: 'PokeCards' },
  { id: 'packs', label: 'Packs' },
  { id: 'learn-to-play', label: 'Learn to Play' },
];

export default function Navbar({ onNavClick, activeSection }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleNavClick = (sectionId) => {
    onNavClick(sectionId);
    setIsMobileMenuOpen(false); // Close mobile menu after clicking
  };

  return (
    <nav className="fixed top-0 left-0 bg-crimson w-screen z-50 min-h-[64px] border-b-2 border-cobalt">
      {/* Desktop Navigation */}
      <div className="hidden md:flex justify-center items-center h-[64px]">
        <div className="flex items-center bg-crimson rounded-full px-8 gap-6 min-h-[44px] shadow-lg">
          <NavButton active={activeSection === "home"} onClick={() => handleNavClick("home")}>HOME</NavButton>
          <NavButton active={activeSection === "pokecards"} onClick={() => handleNavClick("pokecards")}>POKECARDS</NavButton>
          <img
            src={pokeball}
            alt="Pokéball"
            className="w-8 h-8 bg-bg rounded-full mx-4 border-2 border-bg object-cover inline-block"
          />
          <NavButton active={activeSection === "packs"} onClick={() => handleNavClick("packs")}>PACKS</NavButton>
          <NavButton active={activeSection === "learn-to-play"} onClick={() => handleNavClick("learn-to-play")}>LEARN TO PLAY</NavButton>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden flex justify-between items-center h-[64px] px-4">
        <div className="flex items-center">
          <img
            src={pokeball}
            alt="Pokéball"
            className="w-8 h-8 bg-bg rounded-full border-2 border-bg object-cover"
          />
          <span className="ml-2 text-bg font-bold text-lg">Dan's Pokehub</span>
        </div>
        
        {/* Hamburger Menu Button */}
        <button
          onClick={toggleMobileMenu}
          className="text-bg p-2 rounded-md hover:bg-crimson-dark transition-colors"
          aria-label="Toggle menu"
        >
          <div className="w-6 h-6 flex flex-col justify-center items-center">
            <span className={`block w-5 h-0.5 bg-bg transform transition-transform ${isMobileMenuOpen ? 'rotate-45 translate-y-1' : ''}`}></span>
            <span className={`block w-5 h-0.5 bg-bg my-1 transition-opacity ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-5 h-0.5 bg-bg transform transition-transform ${isMobileMenuOpen ? '-rotate-45 -translate-y-1' : ''}`}></span>
          </div>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-crimson border-t border-cobalt">
          <div className="px-4 py-2 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-3 py-2 rounded-md text-bg font-bold transition-colors ${
                  activeSection === item.id 
                    ? "bg-cobalt text-gold" 
                    : "hover:bg-crimson-dark hover:text-gold"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

function NavButton({ children, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`bg-transparent border-none text-bg font-bold text-base px-3 py-2 rounded-full outline-none transition-all cursor-pointer font-poppins
        ${active ? "shadow-lg text-gold" : "hover:text-gold"}`}
      style={{
        textShadow: active
          ? "0 2px 8px #000, 0 0px 6px #fff"
          : "0 2px 4px #22222288",
      }}
    >
      {children}
    </button>
  );
}