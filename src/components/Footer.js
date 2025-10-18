import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa6';
import AnimatedSection from './AnimatedSection';

const Footer = () => {
  return (
    <AnimatedSection
      id="footer"
      className="bg-crimson text-bg pt-12 pb-8 px-4 border-t-4 border-cobalt shadow-lg font-poppins"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <h3 className="text-xl font-bold mb-3 text-bg">Dan’s Pokehub</h3>
          <p>
            Your ultimate destination for all things Pokémon. Collect, battle, and become a Pokémon Master!
          </p>
        </div>
        {/* Quick Links */}
        <div>
          <h4 className="font-semibold mb-3 text-bg">Quick Links</h4>
          <ul className="space-y-2 font-bold">
            {['Home', 'PokeCards', 'Packs', 'Learn to Play'].map((item, i) => (
              <li key={i}>
                <a
                  href={`#${item.toLowerCase().replace(/\s/g, '-')}`}
                  className="hover:underline text-bg"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
        {/* Support */}
        <div>
          <h4 className="font-semibold mb-3 text-bg">Support</h4>
          <ul className="space-y-2 font-bold">
            <li>
              <a href="#" className="hover:underline text-bg">
                FAQ
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:underline text-bg">
                Contact Us
              </a>
            </li>
            <li>
              <a
                href="https://tcg.pokemon.com/en-us/where-to-buy/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline text-bg"
              >
                Where to Buy
              </a>
            </li>
          </ul>
        </div>
        {/* Socials */}
        <div>
          <h4 className="font-semibold mb-3 text-bg">Follow Pokémon</h4>
          <div className="flex space-x-5">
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
                style={{
                  background: "#fff",
                  color: social.color,
                  borderRadius: "9999px",
                  width: 44,
                  height: 44,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 2px 6px #E0E0E0",
                  fontSize: 22
                }}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t text-center text-sm border-cobalt text-bg">
        © {new Date().getFullYear()} Dan’s Pokehub. All rights reserved.
      </div>
    </AnimatedSection>
  );
};

export default Footer;