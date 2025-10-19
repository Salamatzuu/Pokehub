import React from 'react';
import { motion } from 'framer-motion';
import pokemonLanding from '../assets/pokemonpic/pokemonlanding.gif';
import DidYouKnow from './DidYouKnow';

export default function LandingPage() {
  const handleStartJourney = () => {
    window.open('https://www.pokemon.com/us', '_blank', 'noopener,noreferrer');
  };

  const handleExplorePokemon = () => {
    window.open(
      'https://www.pokemon.com/us/pokedex',
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden bg-gradient-to-b from-crimson to-bg pt-20 font-poppins"
    >
      {/* Gradient Bubbles */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(circle at 20% 30%, #fff3f3 0%, transparent 60%), ' +
            'radial-gradient(circle at 80% 80%, #ffdede 0%, transparent 65%), ' +
            'radial-gradient(circle at 70% 10%, #ffdede 0%, transparent 70%)',
          opacity: 0.18,
          mixBlendMode: 'screen',
        }}
      ></div>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-14 z-10">
        <motion.div
          className="flex-1 text-center md:text-left px-4"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight leading-tight text-bg drop-shadow-xl font-poppins">
            Welcome to{' '}
            <span className="text-crimson drop-shadow-lg font-poppins">
              Dan's Pokehub
            </span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 font-normal text-bg drop-shadow font-poppins">
            Explore, collect, and trade your favorite Pokémon cards. Start your
            adventure and become a Pokémon Master!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mt-6">
            <button
              onClick={handleStartJourney}
              className="px-6 sm:px-8 py-3 rounded-full text-base sm:text-lg font-extrabold shadow-xl border-2 bg-gradient-to-r from-crimson to-cobalt text-bg border-cobalt hover:scale-105 transition"
            >
              Start Your Journey
            </button>
            <button
              onClick={handleExplorePokemon}
              className="px-6 sm:px-8 py-3 rounded-full text-base sm:text-lg font-extrabold shadow-xl border-2 bg-bg text-crimson border-crimson hover:scale-105 transition"
            >
              Explore Pokémon
            </button>
          </div>
        </motion.div>

        <motion.div
          className="flex-1 flex justify-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        >
          <motion.img
            src={pokemonLanding}
            alt="Pokémon landing animation"
            className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 shadow-2xl rounded-full object-cover border-4 sm:border-6 md:border-8 border-crimson bg-bg animate-float"
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>

      {/* Did You Know Section */}
      <DidYouKnow />
    </section>
  );
}