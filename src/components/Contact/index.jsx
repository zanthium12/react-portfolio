import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import Container from "../Layout/Container";

const info = [
  { icon: Mail, label: "Email", value: "your@email.com" },
  { icon: Phone, label: "Phone", value: "+91 00000 00000" },
  { icon: MapPin, label: "Location", value: "India" },
];

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: wire this up to your email service / backend
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" className="relative py-24">
      <Container>
        <div className="text-center max-w-xl mx-auto">
          <span className="text-xs font-semibold tracking-wider text-accent-cyan uppercase">
            Get In Touch
          </span>
          <h2 className="font-display mt-3 text-3xl sm:text-4xl font-bold">
            Let's build something <span className="text-gradient">great together</span>
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-14 grid md:grid-cols-5 gap-6"
        >
          <div className="md:col-span-2 space-y-4">
            {info.map(({ icon: Icon, label, value }) => (
              <div key={label} className="card-surface rounded-2xl p-5 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-blue to-accent-cyan flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-xs text-muted">{label}</p>
                  <p className="text-sm font-medium text-white">{value}</p>
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="md:col-span-3 card-surface rounded-2xl p-6 sm:p-8 space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                required
                type="text"
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl bg-surface border border-white/10 px-4 py-3 text-sm text-white placeholder:text-muted focus:outline-none focus:border-accent-cyan transition-colors"
              />
              <input
                required
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl bg-surface border border-white/10 px-4 py-3 text-sm text-white placeholder:text-muted focus:outline-none focus:border-accent-cyan transition-colors"
              />
            </div>
            <textarea
              required
              rows={5}
              placeholder="Your Message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full rounded-xl bg-surface border border-white/10 px-4 py-3 text-sm text-white placeholder:text-muted focus:outline-none focus:border-accent-cyan transition-colors resize-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan px-6 py-3 text-sm font-semibold text-white shadow-glow hover:scale-105 transition-transform duration-300"
            >
              {sent ? "Message Sent!" : "Send Message"} <Send size={16} />
            </button>
          </form>
        </motion.div>
      </Container>
    </section>
  );
};

export default Contact;
