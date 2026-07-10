import { motion } from "framer-motion";
import {
  ExternalLink,
  ShoppingCart,
  UserRound,
  LayoutDashboard,
  CalendarCheck,
  Rocket,
  Newspaper,
} from "lucide-react";
import Container from "../Layout/Container";

const projects = [
  { title: "E-commerce Platform", tag: "React · Node.js", icon: ShoppingCart },
  { title: "Portfolio Website", tag: "React · Tailwind", icon: UserRound },
  { title: "Admin Dashboard", tag: "React · Chart.js", icon: LayoutDashboard },
  { title: "Booking App", tag: "React · Firebase", icon: CalendarCheck },
  { title: "Landing Page", tag: "HTML · CSS · JS", icon: Rocket },
  { title: "Blog Platform", tag: "Next.js · MongoDB", icon: Newspaper },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const ProjectThumb = ({ Icon }) => (
  <div className="aspect-video bg-surface relative overflow-hidden">
    <svg viewBox="0 0 300 168" className="w-full h-full absolute inset-0" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`thumb-${Icon.displayName || Icon.name}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1C2456" />
          <stop offset="100%" stopColor="#141B45" />
        </linearGradient>
      </defs>
      <rect width="300" height="168" fill={`url(#thumb-${Icon.displayName || Icon.name})`} />
      <circle cx="30" cy="24" r="4" fill="#4C8DFF" opacity="0.6" />
      <circle cx="44" cy="24" r="4" fill="#38E2F0" opacity="0.6" />
      <circle cx="58" cy="24" r="4" fill="#A6AEDB" opacity="0.4" />
      <rect x="20" y="44" width="140" height="8" rx="4" fill="rgba(255,255,255,0.12)" />
      <rect x="20" y="60" width="90" height="6" rx="3" fill="rgba(255,255,255,0.08)" />
      <rect x="20" y="90" width="80" height="42" rx="6" fill="rgba(76,141,255,0.15)" stroke="rgba(76,141,255,0.35)" />
      <rect x="108" y="90" width="80" height="42" rx="6" fill="rgba(56,226,240,0.12)" stroke="rgba(56,226,240,0.3)" />
      <rect x="196" y="90" width="80" height="42" rx="6" fill="rgba(255,255,255,0.05)" />
    </svg>

    {/* corner badge, doesn't block the layout preview */}
    <div className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-gradient-to-br from-accent-blue to-accent-cyan flex items-center justify-center shadow-glow">
      <Icon size={17} className="text-white" />
    </div>
  </div>
);

const Portfolio = () => {
  return (
    <section id="portfolio" className="relative py-24">
      <Container>
        <div className="text-center max-w-xl mx-auto">
          <span className="text-xs font-semibold tracking-wider text-accent-cyan uppercase">
            My Work
          </span>
          <h2 className="font-display mt-3 text-3xl sm:text-4xl font-bold">
            Recent <span className="text-gradient">Projects</span>
          </h2>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={container}
          className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={item}
              whileHover={{ y: -6 }}
              className="group relative card-surface rounded-2xl overflow-hidden"
            >
              <ProjectThumb Icon={project.icon} />

              <div className="absolute inset-0 bg-bg/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3">
                <h3 className="font-display text-lg font-semibold text-white text-center px-4">
                  {project.title}
                </h3>
                <p className="text-xs text-muted">{project.tag}</p>
                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan px-4 py-2 text-xs font-semibold text-white"
                >
                  View Project <ExternalLink size={13} />
                </a>
              </div>

              <div className="p-4 group-hover:opacity-0 transition-opacity duration-300">
                <h3 className="font-display text-sm font-semibold text-white">
                  {project.title}
                </h3>
                <p className="text-xs text-muted mt-1">{project.tag}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

export default Portfolio;