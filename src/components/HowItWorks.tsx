import { motion } from "motion/react";

const steps = [
  {
    id: "01",
    name: "Free Consultation",
    description:
      "I analyze your current marketing, website, and goals to find the biggest opportunities for growth.",
  },
  {
    id: "02",
    name: "Custom Growth Plan",
    description:
      "I build a tailored strategy combining high-converting web design and targeted paid ads to scale your revenue.",
  },
  {
    id: "03",
    name: "Scale & Optimize",
    description:
      "I launch your campaigns, optimize your site, and continuously test to maximize your return on ad spend (ROAS).",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-24 sm:py-32 bg-zinc-950 border-y border-white/5"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center mb-16">
          <h2 className="text-xs font-semibold leading-7 text-zinc-400 uppercase tracking-widest">
            Process
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl font-display">
            How I scale your business
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-400 font-light">
            A simple, proven 3-step process to turn your website into a customer
            acquisition machine.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-3 lg:gap-x-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative flex flex-col gap-6 p-8 rounded-3xl bg-ink border border-white/5 hover:border-white/20 transition-colors group"
              >
                <div className="flex items-center gap-4">
                  <span className="text-5xl font-display font-bold text-white/5 group-hover:text-white/10 transition-colors">
                    {step.id}
                  </span>
                  <h3 className="text-xl font-semibold leading-7 text-white font-display">
                    {step.name}
                  </h3>
                </div>
                <p className="text-base leading-7 text-gray-400 font-light">
                  {step.description}
                </p>

                {/* Connecting line for desktop */}
                {index !== steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 border-t-2 border-dashed border-white/10" />
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-20 text-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-black transition-all bg-white rounded-full hover:bg-gray-200 shadow-[0_0_20px_rgba(255,255,255,0.15)]"
          >
            Start Step 01 Today
          </a>
        </div>
      </div>
    </section>
  );
}
