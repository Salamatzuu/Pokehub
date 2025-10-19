import React from 'react';
import AnimatedSection from './AnimatedSection';
import pic1 from '../assets/howtoplay/pic1.jpg';

const steps = [
  {
    title: "Build Your Deck",
    desc: "Choose your Pokémon, Trainer cards, and Energy cards to create a balanced deck.",
  },
  {
    title: "Learn the Rules",
    desc: "Understand turns, attacks, abilities, and how to win the game.",
  },
  {
    title: "Practice Battles",
    desc: "Start with friends or AI opponents to master your strategy.",
  },
  {
    title: "Join Tournaments",
    desc: "Test your skills against other trainers in local and online tournaments.",
  }
];

const pdfUrl = "https://www.pokemon.com/static-assets/content-assets/cms2/pdf/trading-card-game/tcg-alternative-play-handbook-en.pdf";

const LearnToPlay = () => {
  return (
    <AnimatedSection
      id="learn-to-play"
      className="bg-gradient-to-r from-bg to-cobalt py-12 sm:py-16 md:py-20"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8 sm:gap-10 md:gap-14 px-4">
        {/* Left: Steps */}
        <div className="flex-1">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-6 sm:mb-8 md:mb-10 tracking-tight text-crimson drop-shadow font-poppins">
            Getting Started Guide
          </h3>
          <div>
            {steps.map((step, i) => (
              <div
                key={step.title}
                className="flex items-start mb-4 sm:mb-6 hover:translate-x-2 transition-transform duration-300"
              >
                <div className="flex items-center justify-center rounded-full mr-3 sm:mr-5 shadow-md min-w-[40px] min-h-[40px] sm:min-w-[50px] sm:min-h-[50px] bg-bg text-crimson font-bold text-lg sm:text-xl border-2 border-crimson">
                  {i + 1}
                </div>
                <div>
                  <div className="font-bold text-base sm:text-lg mb-1 text-crimson tracking-wide">
                    {step.title}
                  </div>
                  <div className="text-sm sm:text-base text-headline">
                    {step.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="inline-block mt-6 sm:mt-8 md:mt-10 px-6 sm:px-8 py-3 text-base sm:text-lg font-semibold rounded-full shadow-lg bg-gradient-to-r from-crimson to-cobalt text-headline border-2 border-cobalt hover:scale-105 transition"
          >
            Download Complete Guide
          </a>
        </div>
        {/* Right: Image */}
        <div className="flex-1 flex justify-center items-center mt-6 md:mt-0">
          <img
            src={pic1}
            alt="People playing Pokémon trading card game"
            className="w-full max-w-sm sm:max-w-md md:max-w-lg rounded-xl sm:rounded-2xl border-2 sm:border-4 border-crimson shadow-xl object-cover animate-float"
          />
        </div>
      </div>
    </AnimatedSection>
  );
};

export default LearnToPlay;