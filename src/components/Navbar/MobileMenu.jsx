import { AnimatePresence, motion } from "framer-motion";
import { Home, User, Layers, Briefcase, Mail } from "lucide-react";

const links = [
  { label: "Home", href: "#home", icon: Home },
  { label: "About", href: "#about", icon: User },
  { label: "Services", href: "#services", icon: Layers },
  { label: "Portfolio", href: "#portfolio", icon: Briefcase },
  { label: "Contact", href: "#contact", icon: Mail },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, x: 24 },
  show: { opacity: 1, x: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

const MobileMenu = ({ isOpen, onClose }) => {
  const handleClick = (e, href) => {
    e.preventDefault();
    onClose();
    // wait for the overlay to close before scrolling, so the target position is correct
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-40 md:hidden bg-bg/97 backdrop-blur-xl flex flex-col justify-center px-8"
        >
          <motion.nav
            variants={container}
            initial="hidden"
            animate="show"
            className="flex flex-col"
          >
            {links.map(({ label, href, icon: Icon }) => (
              <motion.a
                key={label}
                variants={item}
                href={href}
                onClick={(e) => handleClick(e, href)}
                className="flex items-center gap-4 py-4 border-b border-white/5 text-2xl font-display font-semibold text-white active:text-accent-cyan transition-colors"
              >
                <span className="w-10 h-10 shrink-0 rounded-xl card-surface flex items-center justify-center text-accent-cyan">
                  <Icon size={18} />
                </span>
                {label}
              </motion.a>
            ))}
          </motion.nav>

          <motion.a
            variants={item}
            initial="hidden"
            animate="show"
            href="#contact"
            onClick={(e) => handleClick(e, "#contact")}
            className="mt-10 text-center rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan px-6 py-3.5 text-base font-semibold text-white shadow-glow"
          >
            Let's Talk
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;