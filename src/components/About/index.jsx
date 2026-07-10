import { motion } from "framer-motion";
import { Code2, Palette, Rocket } from "lucide-react";
import Container from "../Layout/Container";

const facts = [
  { icon: Code2, title: "Clean Code", desc: "Readable, scalable, well-structured." },
  { icon: Palette, title: "Design Sense", desc: "Interfaces that feel intentional." },
  { icon: Rocket, title: "Fast Delivery", desc: "Ship quickly without cutting corners." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const About = () => {
  return (
    <section id="about" className="relative py-24">
      <Container>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="grid md:grid-cols-2 gap-14 items-center"
        >
          <div>
            <span className="text-xs font-semibold tracking-wider text-accent-cyan uppercase">
              About Me
            </span>
            <h2 className="font-display mt-3 text-3xl sm:text-4xl font-bold">
              Turning ideas into <span className="text-gradient">digital reality</span>
            </h2>
            <p className="mt-6 text-muted leading-relaxed">
              I'm a full stack developer focused on building modern, responsive
              web experiences. From crafting pixel-perfect interfaces to
              wiring up solid backends, I care about the details that make a
              product feel finished. Replace this paragraph with your own
              story, background and what drives you.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4">
              {facts.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="card-surface rounded-2xl p-4">
                  <Icon size={20} className="text-accent-cyan" />
                  <h4 className="mt-3 text-sm font-semibold text-white">
                    {title}
                  </h4>
                  <p className="mt-1 text-xs text-muted">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="glow-ring w-[280px] h-[280px] top-10 right-0 mx-auto" />
            <div className="relative card-surface rounded-3xl p-8">
              <ul className="space-y-4">
                {[
                  ["Name", "Prashant Ojha"],
                  ["Role", "Full Stack Developer"],
                  ["Experience", "3+ Years"],
                  ["Location", "India"],
                  ["Availability", "Open to work"],
                ].map(([label, value]) => (
                  <li
                    key={label}
                    className="flex justify-between border-b border-white/5 pb-3 text-sm"
                  >
                    <span className="text-muted">{label}</span>
                    <span className="font-medium text-white">{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default About;
