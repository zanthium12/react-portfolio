import { motion } from "framer-motion";
import { Code, Smartphone, Search, PenTool } from "lucide-react";
import Container from "../Layout/Container";

const services = [
  {
    icon: Code,
    title: "Web Development",
    desc: "Fast, responsive websites and web apps built with modern frameworks.",
  },
  {
    icon: PenTool,
    title: "UI/UX Design",
    desc: "Clean, user-first interfaces designed to convert and delight.",
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    desc: "Every screen size covered, from mobile to large desktop displays.",
  },
  {
    icon: Search,
    title: "SEO Optimization",
    desc: "Sites structured to rank and load fast where it matters.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Services = () => {
  return (
    <section id="services" className="relative py-24">
      <Container>
        <div className="text-center max-w-xl mx-auto">
          <span className="text-xs font-semibold tracking-wider text-accent-cyan uppercase">
            What I Do
          </span>
          <h2 className="font-display mt-3 text-3xl sm:text-4xl font-bold">
            Services built for <span className="text-gradient">real growth</span>
          </h2>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
          className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map(({ icon: Icon, title, desc }) => (
            <motion.div
              key={title}
              variants={item}
              whileHover={{ y: -8 }}
              className="card-surface rounded-2xl p-6 transition-shadow duration-300 hover:shadow-glow"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-accent-blue to-accent-cyan flex items-center justify-center">
                <Icon size={20} className="text-white" />
              </div>
              <h3 className="font-display mt-5 text-lg font-semibold text-white">
                {title}
              </h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

export default Services;
