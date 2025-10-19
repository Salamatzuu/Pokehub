import React, { useState, useEffect } from "react";
import AnimatedSection from "./AnimatedSection";

const facts = [
  "Pikachu was not originally the mascot—Clefairy almost had the spot!",
  "Ditto and Mew have nearly identical genetic code.",
  "Bulbasaur is number 001 in the Pokédex.",
  "The Pokémon Trading Card Game was first published in 1996.",
  "Gengar is known for its mischievous pranks.",
  "Charizard is one of the most valuable Pokémon cards!"
];

export default function DidYouKnow() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    setIdx(Math.floor(Math.random() * facts.length));
  }, []);
  const nextFact = () => setIdx((idx + 1) % facts.length);

  return (
    <AnimatedSection className="bg-gradient-to-r from-crimson to-cobalt rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 mt-6 sm:mt-8 mx-auto max-w-sm sm:max-w-md text-center font-poppins">
      <h3 className="font-bold text-lg sm:text-xl mb-2 sm:mb-3 text-bg tracking-wide font-poppins">
        Did You Know?
      </h3>
      <div className="bg-bg text-crimson rounded-lg sm:rounded-xl font-bold p-3 sm:p-4 md:p-5 mb-3 sm:mb-4 font-poppins text-sm sm:text-base">
        {facts[idx]}
      </div>
      <button
        onClick={nextFact}
        className="bg-crimson text-bg rounded-lg py-2 px-4 sm:px-5 font-bold border-none font-poppins hover:bg-cobalt transition text-sm sm:text-base"
      >
        Another Fact!
      </button>
    </AnimatedSection>
  );
}