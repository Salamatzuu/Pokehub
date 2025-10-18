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
    <AnimatedSection className="bg-gradient-to-r from-crimson to-cobalt rounded-2xl shadow-lg p-8 mt-8 mx-auto max-w-md text-center font-poppins">
      <h3 className="font-bold text-xl mb-3 text-bg tracking-wide font-poppins">
        Did You Know?
      </h3>
      <div className="bg-bg text-crimson rounded-xl font-bold p-5 mb-4 font-poppins">
        {facts[idx]}
      </div>
      <button
        onClick={nextFact}
        className="bg-crimson text-bg rounded-lg py-2 px-5 font-bold border-none font-poppins hover:bg-cobalt transition"
      >
        Another Fact!
      </button>
    </AnimatedSection>
  );
}