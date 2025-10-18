import React, { useState } from 'react';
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

const borderColors = [
  'border-gold',
  'border-cobalt',
  'border-crimson'
];

const textColors = [
  'text-gold',
  'text-cobalt',
  'text-crimson'
];

const Packs = () => {
  const [startIdx, setStartIdx] = useState(0);

  const handleNext = () => {
    setStartIdx((startIdx + 3) % packsData.length);
  };

  const handlePrev = () => {
    setStartIdx((startIdx - 3 + packsData.length) % packsData.length);
  };

  const currentCards = [
    packsData[startIdx % packsData.length],
    packsData[(startIdx + 1) % packsData.length],
    packsData[(startIdx + 2) % packsData.length],
  ];

  return (
    <AnimatedSection
      id="packs"
      className="py-20 px-4 flex flex-col items-center bg-gradient-to-b from-cobalt to-bg"
    >
      <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-12 text-crimson drop-shadow-xl">
        Pokémon Boxes & Packs
      </h2>
      {/* Card Row */}
      <div className="relative w-full max-w-6xl flex items-center justify-center mb-10">
        {/* Left Arrow */}
        <button
          onClick={handlePrev}
          aria-label="Previous"
          className="absolute left-0 md:-left-12 top-1/2 -translate-y-1/2 rounded-full p-4 text-3xl font-bold bg-crimson text-bg border-2 border-cobalt shadow-lg transition-transform hover:scale-110"
        >
          &#8249;
        </button>
        {/* Packs Display */}
        <div className="flex flex-row justify-center items-stretch gap-10">
          {currentCards.map((pack, idx) => (
            <div
              key={pack.name}
              className={`flex flex-col items-center rounded-2xl shadow-lg hover:scale-105 transition-transform bg-headline bg-opacity-90 p-8 w-80 backdrop-blur`}
            >
              <img
                src={require(`../assets/boxandpacks/${pack.img}`)}
                alt={pack.name}
                className="rounded-xl mb-7 w-60 h-44 object-contain bg-bg border-4 border-gold shadow-lg"
              />
              <div
                className={`text-2xl font-bold mb-2 text-center ${textColors[idx % textColors.length]} drop-shadow`}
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
          className="absolute right-0 md:-right-12 top-1/2 -translate-y-1/2 rounded-full p-4 text-3xl font-bold bg-crimson text-bg border-2 border-cobalt shadow-lg transition-transform hover:scale-110"
        >
          &#8250;
        </button>
      </div>
      {/* Pagination Dots */}
      <div className="flex gap-3 mt-4 z-10">
        {Array.from({ length: Math.ceil(packsData.length / 3) }).map((_, idx) => (
          <span
            key={idx}
            className={`w-4 h-4 rounded-full border-2 ${idx === Math.floor(startIdx / 3) ? "bg-crimson" : "bg-cobalt"}`}
          />
        ))}
      </div>
      {/* More Packs Button */}
      <div className="mt-12 mb-4 z-10">
        <a
          href="https://tcg.pokemon.com/en-us/all-expansions/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-4 text-lg font-bold rounded-full shadow-lg bg-crimson text-bg border-4 border-cobalt hover:scale-105 transition"
        >
          More Packs and Boxes
        </a>
      </div>
    </AnimatedSection>
  );
};

export default Packs;