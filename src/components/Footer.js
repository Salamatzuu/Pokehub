import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa6';
import AnimatedSection from './AnimatedSection';

const Footer = () => {
  return (
    <AnimatedSection
      id="footer"
      className="bg-crimson text-bg pt-8 sm:pt-10 md:pt-12 pb-6 sm:pb-8 px-4 border-t-4 border-cobalt shadow-lg font-poppins"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {/* Brand */}
        <div className="text-center sm:text-left">
          <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 text-bg">Dan's Pokehub</h3>
          <p className="text-sm sm:text-base">
            Your ultimate destination for all things Pokémon. Collect, battle, and become a Pokémon Master!
          </p>
        </div>
        {/* Quick Links */}
        <div className="text-center sm:text-left">
          <h4 className="font-semibold mb-2 sm:mb-3 text-bg text-base sm:text-lg">Quick Links</h4>
          <ul className="space-y-1 sm:space-y-2 font-bold text-sm sm:text-base">
            {['Home', 'PokeCards', 'Packs', 'Learn to Play'].map((item, i) => (
              <li key={i}>
                <a
                  href={`#${item.toLowerCase().replace(/\s/g, '-')}`}
                  className="hover:underline text-bg transition-colors hover:text-gold"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
        {/* Support */}
        <div className="text-center sm:text-left">
          <h4 className="font-semibold mb-2 sm:mb-3 text-bg text-base sm:text-lg">Support</h4>
          <ul className="space-y-1 sm:space-y-2 font-bold text-sm sm:text-base">
            <li>
              <a href="#" className="hover:underline text-bg transition-colors hover:text-gold">
                FAQ
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:underline text-bg transition-colors hover:text-gold">
                Contact Us
              </a>
            </li>
            <li>
              <a
                href="https://tcg.pokemon.com/en-us/where-to-buy/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline text-bg transition-colors hover:text-gold"
              >
                Where to Buy
              </a>
            </li>
          </ul>
        </div>
        {/* Socials */}
        <div className="text-center sm:text-left">
          <h4 className="font-semibold mb-2 sm:mb-3 text-bg text-base sm:text-lg">Follow Pokémon</h4>
          <div className="flex justify-center sm:justify-start space-x-3 sm:space-x-5">
            {[
              { href: "https://www.facebook.com/Pokemon", color: "#0047AB", icon: <FaFacebookF /> },
              { href: "https://twitter.com/Pokemon", color: "#0047AB", icon: <FaTwitter /> },
              { href: "https://instagram.com/pokemon", color: "#DC143C", icon: <FaInstagram /> },
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform hover:scale-110"
                style={{
                  background: "#fff",
                  color: social.color,
                  borderRadius: "9999px",
                  width: 36,
                  height: 36,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 2px 6px #E0E0E0",
                  fontSize: 16
                }}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-6 sm:mt-8 pt-4 sm:pt-6 border-t text-center text-xs sm:text-sm border-cobalt text-bg">
        © {new Date().getFullYear()} Dan's Pokehub. All rights reserved.
      </div>
    </AnimatedSection>
  );
};

export default Footer;