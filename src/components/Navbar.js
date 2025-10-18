import React from 'react';
import pokeball from '../assets/Logo/pokeball.jpg';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'pokecards', label: 'PokeCards' },
  { id: 'packs', label: 'Packs' },
  { id: 'learn-to-play', label: 'Learn to Play' },
];

export default function Navbar({ onNavClick, activeSection }) {
  return (
    <nav className="fixed top-0 left-0 bg-crimson w-screen z-50 min-h-[64px] border-b-2 border-cobalt">
      <div className="flex justify-center items-center h-[64px]">
        <div className="flex items-center bg-crimson rounded-full px-8 gap-6 min-h-[44px] shadow-lg">
          <NavButton active={activeSection === "home"} onClick={() => onNavClick("home")}>HOME</NavButton>
          <NavButton active={activeSection === "pokecards"} onClick={() => onNavClick("pokecards")}>POKECARDS</NavButton>
          <img
            src={pokeball}
            alt="Pokéball"
            className="w-8 h-8 bg-bg rounded-full mx-4 border-2 border-bg object-cover inline-block"
          />
          <NavButton active={activeSection === "packs"} onClick={() => onNavClick("packs")}>PACKS</NavButton>
          <NavButton active={activeSection === "learn-to-play"} onClick={() => onNavClick("learn-to-play")}>LEARN TO PLAY</NavButton>
        </div>
      </div>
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