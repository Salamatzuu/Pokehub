import React, { useState, useEffect } from 'react';
import AnimatedSection from './AnimatedSection';

const packsData = [
  { img: 'Destined Rivals Box.png', name: 'Destined Rivals Box' },
  { img: 'Journey Together Box.png', name: 'Journey Together Box' },
  { img: 'Prismatic booster box.png', name: 'Prismatic Booster Box' },
  { img: 'Stellar crown box.png', name: 'Stellar Crown Box' },
  { img: 'Twilight Booster box.png', name: 'Twilight Booster Box' },
  { img: 'Destined Rivals Packs.png', name: 'Destined Rivals Packs' },
  { img: 'Journey Together Pack.png', name: 'Journey Together Pack' },
  { img: 'prismatic booster pack.png', name: 'Prismatic Booster Pack' },
  { img: 'Stellar crown pack.png', name: 'Stellar Crown Pack' },
  { img: 'Twilight booster pack.png', name: 'Twilight Booster Pack' }
];

const textColors = [
  'text-gold',
  'text-cobalt',
  'text-crimson'
];

// Dynamic packs per page based on screen size
const getPacksPerPage = () => {
  if (typeof window !== 'undefined') {
    if (window.innerWidth < 640) return 1; // Mobile: 1 pack
    if (window.innerWidth < 768) return 2; // Small tablet: 2 packs
    return 3; // Desktop: 3 packs
  }
  return 3; // Default for server-side rendering
};

const Packs = () => {
  const [packsPerPage, setPacksPerPage] = useState(getPacksPerPage());
  const [startIdx, setStartIdx] = useState(0);

  // Update packs per page on window resize
  useEffect(() => {
    const handleResize = () => {
      const newPacksPerPage = getPacksPerPage();
      setPacksPerPage(newPacksPerPage);
      // Adjust startIdx if needed
      setStartIdx(prev => Math.floor(prev / newPacksPerPage) * newPacksPerPage);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNext = () => {
    setStartIdx((startIdx + packsPerPage) % packsData.length);
  };

  const handlePrev = () => {
    setStartIdx((startIdx - packsPerPage + packsData.length) % packsData.length);
  };

  const currentCards = [];
  for (let i = 0; i < packsPerPage; i++) {
    currentCards.push(packsData[(startIdx + i) % packsData.length]);
  }

  return (
    <AnimatedSection
      id="packs"
      className="py-12 sm:py-16 md:py-20 px-4 flex flex-col items-center bg-gradient-to-b from-cobalt to-bg"
    >
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mb-8 sm:mb-12 text-crimson drop-shadow-xl">
        Pokémon Boxes & Packs
      </h2>
      {/* Card Row */}
      <div className="relative w-full max-w-6xl flex items-center justify-center mb-6 sm:mb-10">
        {/* Left Arrow */}
        <button
          onClick={handlePrev}
          aria-label="Previous"
          className="absolute left-2 sm:left-4 md:-left-12 top-1/2 -translate-y-1/2 rounded-full p-2 sm:p-3 md:p-4 text-xl sm:text-2xl md:text-3xl font-bold bg-crimson text-bg border-2 border-cobalt shadow-lg transition-transform hover:scale-110 z-20"
        >
          &#8249;
        </button>
        {/* Packs Display */}
        <div className="flex flex-row justify-center items-stretch gap-4 sm:gap-6 md:gap-10 px-8 sm:px-12 md:px-16">
          {currentCards.map((pack, idx) => (
            <div
              key={pack.name}
              className={`flex flex-col items-center rounded-xl sm:rounded-2xl shadow-lg hover:scale-105 transition-transform bg-headline bg-opacity-90 p-4 sm:p-6 md:p-8 w-64 sm:w-72 md:w-80 backdrop-blur`}
            >
              <img
                src={require(`../assets/boxandpacks/${pack.img}`)}
                alt={pack.name}
                className="rounded-lg sm:rounded-xl mb-4 sm:mb-6 md:mb-7 w-48 sm:w-56 md:w-60 h-32 sm:h-40 md:h-44 object-contain bg-bg border-2 sm:border-3 md:border-4 border-gold shadow-lg"
              />
              <div
                className={`text-lg sm:text-xl md:text-2xl font-bold mb-2 text-center ${textColors[idx % textColors.length]} drop-shadow px-2`}
              >
                {pack.name}
              </div>
            </div>
          ))}
        </div>
        {/* Right Arrow */}
        <button
          onClick={handleNext}
          aria-label="Next"
          className="absolute right-2 sm:right-4 md:-right-12 top-1/2 -translate-y-1/2 rounded-full p-2 sm:p-3 md:p-4 text-xl sm:text-2xl md:text-3xl font-bold bg-crimson text-bg border-2 border-cobalt shadow-lg transition-transform hover:scale-110 z-20"
        >
          &#8250;
        </button>
      </div>
      {/* Pagination Dots */}
      <div className="flex gap-2 sm:gap-3 mt-4 z-10">
        {Array.from({ length: Math.ceil(packsData.length / packsPerPage) }).map((_, idx) => (
          <span
            key={idx}
            className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full border-2 ${idx === Math.floor(startIdx / packsPerPage) ? "bg-crimson" : "bg-cobalt"}`}
          />
        ))}
      </div>
      {/* More Packs Button */}
      <div className="mt-8 sm:mt-12 mb-4 z-10 px-4">
        <a
          href="https://tcg.pokemon.com/en-us/all-expansions/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-bold rounded-full shadow-lg bg-crimson text-bg border-2 sm:border-4 border-cobalt hover:scale-105 transition"
        >
          More Packs and Boxes
        </a>
      </div>
    </AnimatedSection>
  );
};

export default Packs;