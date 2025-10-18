import React, { useState } from "react";
import AnimatedSection from "./AnimatedSection";
import Articuno from "../assets/pokemoncard/Articuno.png";
import Charizard from "../assets/pokemoncard/Charizard.jpg";
import Charizard1st from "../assets/pokemoncard/Charizard1st.jpg";
import CharizardEx from "../assets/pokemoncard/CharizardEx.jpg";
import GengarVmax from "../assets/pokemoncard/GengarVmax.jpg";
import GiratinaV from "../assets/pokemoncard/Giratina.jpg";
import GreninjaEx from "../assets/pokemoncard/GreninjaEx.jpg";
import LugiaV from "../assets/pokemoncard/LugiaV.jpg";
import MewEx from "../assets/pokemoncard/MewEx.jpg";
import PrimeCatcher from "../assets/pokemoncard/PrimeCatcher.jpg";
import Umbreon from "../assets/pokemoncard/umbreon.png";
import UmbreonVmax from "../assets/pokemoncard/UmbreonVmax.jpg";
import "../App.css";

const pokemonCards = [
  { img: Articuno },
  { img: Charizard },
  { img: Charizard1st },
  { img: CharizardEx },
  { img: GengarVmax },
  { img: GiratinaV },
  { img: GreninjaEx },
  { img: LugiaV },
  { img: MewEx },
  { img: PrimeCatcher },
  { img: Umbreon },
  { img: UmbreonVmax },
];

const CARDS_PER_PAGE = 3;

export default function PokeCards() {
  const [startIdx, setStartIdx] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalCardIdx, setModalCardIdx] = useState(null);

  const goToPrev = () => setStartIdx((prev) => Math.max(0, prev - CARDS_PER_PAGE));
  const goToNext = () =>
    setStartIdx((prev) =>
      Math.min(pokemonCards.length - CARDS_PER_PAGE, prev + CARDS_PER_PAGE)
    );

  const openModal = (idx) => {
    setModalCardIdx(idx);
    setModalOpen(true);
    document.body.style.overflow = "hidden";
  };
  const closeModal = () => {
    setModalOpen(false);
    setModalCardIdx(null);
    document.body.style.overflow = "";
  };

  const goModalPrev = () =>
    setModalCardIdx((prev) => (prev === 0 ? pokemonCards.length - 1 : prev - 1));
  const goModalNext = () =>
    setModalCardIdx((prev) =>
      prev === pokemonCards.length - 1 ? 0 : prev + 1
    );

  const currentCards = pokemonCards.slice(startIdx, startIdx + CARDS_PER_PAGE);

  return (
    <AnimatedSection
      id="pokecards"
      className="relative min-h-screen flex flex-col items-center justify-start overflow-x-hidden bg-gradient-to-b from-bg to-cobalt"
    >
      {/* Background lighting */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(ellipse at top left, #FFD700 0%, transparent 60%), radial-gradient(ellipse at bottom right, #0047AB 0%, transparent 60%)",
          opacity: 0.18,
          mixBlendMode: "screen",
        }}
      ></div>
      {/* Header */}
      <div className="w-full max-w-5xl mx-auto mt-16 mb-4 z-10 text-center">
        <h2 className="text-5xl md:text-6xl font-extrabold mb-2 text-crimson drop-shadow-xl">
          FEATURED CARDS
        </h2>
      </div>
      {/* Cards Row */}
      <div className="relative w-full max-w-4xl flex items-center justify-center z-10 px-2">
        <button
          className={`absolute left-0 md:-left-12 top-1/2 -translate-y-1/2 rounded-full p-4 text-3xl shadow-lg font-bold bg-crimson text-bg border-2 border-cobalt
            ${startIdx === 0 ? "opacity-30 cursor-not-allowed" : ""}`}
          onClick={goToPrev}
          disabled={startIdx === 0}
        >
          &#8249;
        </button>
        <div className="flex flex-row justify-center items-end w-full gap-8">
          {currentCards.map((card, idx) => (
            <div
              key={idx}
              className="relative flex flex-col items-center justify-end z-10 cursor-pointer shadow-lg hover:scale-105 transition-transform bg-gradient-to-br from-cobalt via-gold to-crimson rounded-2xl border-4 border-crimson"
              onClick={() => openModal(startIdx + idx)}
            >
              <img
                src={card.img}
                alt={`Pokemon Card ${idx + 1}`}
                className="w-56 md:w-72 h-80 object-contain rounded-xl shadow-xl bg-bg border-4 border-cobalt animate-float"
              />
            </div>
          ))}
        </div>
        <button
          className={`absolute right-0 md:-right-12 top-1/2 -translate-y-1/2 rounded-full p-4 text-3xl shadow-lg font-bold bg-crimson text-bg border-2 border-cobalt
            ${startIdx >= pokemonCards.length - CARDS_PER_PAGE
              ? "opacity-30 cursor-not-allowed"
              : ""}`}
          onClick={goToNext}
          disabled={startIdx >= pokemonCards.length - CARDS_PER_PAGE}
        >
          &#8250;
        </button>
      </div>
      {/* Pagination Dots */}
      <div className="flex gap-2 mt-8 z-10">
        {Array.from({
          length: Math.ceil(pokemonCards.length / CARDS_PER_PAGE),
        }).map((_, idx) => (
          <span
            key={idx}
            className={`w-4 h-4 rounded-full border-2 ${idx === startIdx / CARDS_PER_PAGE ? "bg-crimson" : "bg-cobalt"}`}
          />
        ))}
      </div>
      {/* More Pokémon Button */}
      <div className="mt-10 mb-16 z-10">
        <a
          href="https://tcg.pokemon.com/en-us/all-galleries/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-4 text-lg font-bold rounded-full shadow-lg bg-crimson text-bg border-4 border-cobalt hover:scale-105 transition"
        >
          More Pokémon Cards
        </a>
      </div>
      {/* Modal */}
      {modalOpen && modalCardIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center modal-overlay"
          onClick={closeModal}
        >
          <div
            className="relative rounded-xl max-w-2xl mx-auto p-8 flex flex-col items-center shadow-lg bg-gradient-to-br from-bg to-crimson border-4 border-cobalt"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-3 right-3 text-3xl rounded-full w-10 h-10 flex items-center justify-center shadow font-bold bg-crimson text-bg border-2 border-cobalt"
              onClick={closeModal}
            >
              ✖
            </button>
            <button
              className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full p-3 text-2xl shadow-lg font-bold bg-crimson text-bg border-2 border-cobalt"
              onClick={goModalPrev}
            >
              &#8249;
            </button>
            <button
              className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full p-3 text-2xl shadow-lg font-bold bg-crimson text-bg border-2 border-cobalt"
              onClick={goModalNext}
            >
              &#8250;
            </button>
            <img
              src={pokemonCards[modalCardIdx].img}
              alt="Pokemon Card Modal"
              className="w-80 h-[440px] object-contain rounded-xl border-4 border-cobalt bg-bg shadow-xl"
            />
          </div>
        </div>
      )}
    </AnimatedSection>
  );
}