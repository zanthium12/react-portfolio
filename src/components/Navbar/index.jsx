import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Container from "../Layout/Container";
import NavLinks from "./NavLinks";
import MobileMenu from "./MobileMenu";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-bg/80 backdrop-blur-lg border-b border-white/5 py-3" : "py-5"
      }`}
    >
      <Container className="flex items-center justify-between">
        <a href="#home" className="font-display text-xl font-bold text-white">
         Prashant Ojha<span className="text-gradient">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          <NavLinks />
        </nav>

        <a
          href="#contact"
          className="hidden md:inline-block rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan px-5 py-2.5 text-sm font-semibold text-white shadow-glow hover:scale-105 transition-transform duration-300"
        >
          Let's Talk
        </a>

        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="relative z-50 md:hidden text-white"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </Container>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </motion.header>
  );
};

export default Navbar;