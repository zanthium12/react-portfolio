import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Container from "../Layout/Container";

const stats = [
  { label: "Projects Delivered", value: "40+", pos: "top-6 -left-10" },
  { label: "Client Satisfaction", value: "98%", pos: "top-1/3 -right-12" },
  { label: "Years Experience", value: "3+", pos: "bottom-10 -left-14" },
];

const line1 = "Hi, I'm".split(" ");
const line2 = "Full Stack Developer".split(" ");

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const word = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden"
    >
      {/* signature ambient glow */}
      <div className="glow-ring w-[420px] h-[420px] top-[-100px] right-[-100px]" />
      <div className="glow-ring w-[300px] h-[300px] bottom-[-80px] left-[-80px]" />

      <Container className="relative grid md:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full card-surface px-4 py-1.5 text-xs font-medium text-accent-cyan">
            <Sparkles size={14} /> Available for new projects
          </span>

          <motion.h1
            variants={container}
            initial="hidden"
            animate="show"
            className="font-display mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight"
          >
            <span className="block">
              {line1.map((w, i) => (
                <motion.span key={i} variants={word} className="inline-block mr-3">
                  {w}
                </motion.span>
              ))}
              <motion.span variants={word} className="inline-block text-gradient">
                Prashant Ojha
              </motion.span>
            </span>
            <span className="block mt-1">
              {line2.map((w, i) => (
                <motion.span key={i} variants={word} className="inline-block mr-3">
                  {w}
                </motion.span>
              ))}
              <motion.span
                className="inline-block w-[3px] h-9 sm:h-11 bg-accent-cyan align-middle ml-1"
                animate={{ opacity: [1, 1, 0, 0] }}
                transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
              />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-6 text-muted text-base sm:text-lg max-w-md"
          >
            I design and build fast, modern websites and web apps that turn
            ideas into products people actually enjoy using.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.05 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan px-6 py-3 text-sm font-semibold text-white shadow-glow hover:scale-105 transition-transform duration-300"
            >
              View My Work <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white hover:bg-white/5 transition-colors duration-300"
            >
              Contact Me
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="card-surface rounded-3xl p-3 shadow-glow">
            <div className="rounded-2xl bg-surface aspect-[4/3] overflow-hidden relative">
              <svg
                viewBox="0 0 400 300"
                className="w-full h-full"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4C8DFF" />
                    <stop offset="100%" stopColor="#38E2F0" />
                  </linearGradient>
                  <linearGradient id="panelGlow" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#1C2456" />
                    <stop offset="100%" stopColor="#141B45" />
                  </linearGradient>
                </defs>

                {/* browser window */}
                <rect x="20" y="20" width="360" height="260" rx="14" fill="url(#panelGlow)" stroke="rgba(255,255,255,0.08)" />
                {/* window controls */}
                <circle cx="40" cy="38" r="4" fill="#4C8DFF" opacity="0.7" />
                <circle cx="54" cy="38" r="4" fill="#38E2F0" opacity="0.7" />
                <circle cx="68" cy="38" r="4" fill="#A6AEDB" opacity="0.5" />
                <rect x="90" y="33" width="180" height="10" rx="5" fill="rgba(255,255,255,0.06)" />

                {/* sidebar */}
                <rect x="34" y="58" width="60" height="206" rx="8" fill="rgba(255,255,255,0.03)" />
                <rect x="44" y="72" width="40" height="6" rx="3" fill="#38E2F0" opacity="0.8" />
                <rect x="44" y="92" width="40" height="6" rx="3" fill="rgba(255,255,255,0.15)" />
                <rect x="44" y="112" width="40" height="6" rx="3" fill="rgba(255,255,255,0.15)" />
                <rect x="44" y="132" width="30" height="6" rx="3" fill="rgba(255,255,255,0.15)" />

                {/* headline block */}
                <rect x="106" y="66" width="120" height="10" rx="5" fill="#F1F4FF" opacity="0.9" />
                <rect x="106" y="84" width="80" height="8" rx="4" fill="rgba(255,255,255,0.2)" />

                {/* stat cards */}
                <rect x="106" y="106" width="66" height="46" rx="8" fill="rgba(76,141,255,0.12)" stroke="rgba(76,141,255,0.4)" />
                <rect x="116" y="116" width="30" height="7" rx="3" fill="#4C8DFF" />
                <rect x="116" y="130" width="40" height="5" rx="2.5" fill="rgba(255,255,255,0.3)" />

                <rect x="182" y="106" width="66" height="46" rx="8" fill="rgba(56,226,240,0.12)" stroke="rgba(56,226,240,0.4)" />
                <rect x="192" y="116" width="30" height="7" rx="3" fill="#38E2F0" />
                <rect x="192" y="130" width="40" height="5" rx="2.5" fill="rgba(255,255,255,0.3)" />

                {/* bar chart */}
                <rect x="106" y="166" width="142" height="80" rx="8" fill="rgba(255,255,255,0.03)" />
                <rect x="120" y="205" width="14" height="30" rx="3" fill="url(#barGrad)" opacity="0.5" />
                <rect x="142" y="190" width="14" height="45" rx="3" fill="url(#barGrad)" opacity="0.7" />
                <rect x="164" y="175" width="14" height="60" rx="3" fill="url(#barGrad)" />
                <rect x="186" y="195" width="14" height="40" rx="3" fill="url(#barGrad)" opacity="0.7" />
                <rect x="208" y="182" width="14" height="53" rx="3" fill="url(#barGrad)" opacity="0.85" />

                {/* code block */}
                <rect x="266" y="58" width="94" height="206" rx="8" fill="rgba(0,0,0,0.25)" />
                <rect x="278" y="72" width="50" height="6" rx="3" fill="#4C8DFF" opacity="0.8" />
                <rect x="278" y="88" width="66" height="5" rx="2.5" fill="rgba(255,255,255,0.2)" />
                <rect x="278" y="100" width="40" height="5" rx="2.5" fill="rgba(255,255,255,0.15)" />
                <rect x="288" y="112" width="56" height="5" rx="2.5" fill="rgba(255,255,255,0.15)" />
                <rect x="288" y="124" width="46" height="5" rx="2.5" fill="#38E2F0" opacity="0.6" />
                <rect x="278" y="140" width="30" height="5" rx="2.5" fill="rgba(255,255,255,0.15)" />
                <rect x="278" y="156" width="60" height="5" rx="2.5" fill="rgba(255,255,255,0.15)" />
                <rect x="288" y="168" width="50" height="5" rx="2.5" fill="rgba(255,255,255,0.15)" />
                <rect x="288" y="180" width="40" height="5" rx="2.5" fill="#4C8DFF" opacity="0.6" />
                <rect x="278" y="196" width="66" height="5" rx="2.5" fill="rgba(255,255,255,0.15)" />
              </svg>
            </div>
          </div>

          {/* Mobile: clean 3-column row under the mockup, no overlap */}
          <div className="grid grid-cols-3 gap-2.5 mt-5 md:hidden">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="card-surface rounded-xl px-2.5 py-3 text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + i * 0.15 }}
              >
                <p className="font-display text-base font-bold text-white">
                  {stat.value}
                </p>
                <p className="text-[10px] text-muted leading-tight mt-0.5">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Desktop: floating cards over the mockup */}
          <div className="hidden md:block">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className={`absolute ${stat.pos} card-surface rounded-xl px-4 py-3 shadow-glow animate-float`}
                style={{ animationDelay: `${i * 0.6}s` }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 + i * 0.2 }}
              >
                <p className="font-display text-lg font-bold text-white">
                  {stat.value}
                </p>
                <p className="text-[11px] text-muted whitespace-nowrap">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default Hero;