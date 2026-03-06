import { motion } from "motion/react";
import {
  LayoutTemplate,
  Megaphone,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    title: "Website Design & Conversion Optimization",
    description:
      "I build beautiful, high-converting websites that turn visitors into paying customers. Stop losing sales to a confusing user experience.",
    icon: LayoutTemplate,
    benefits: [
      "Custom Shopify & WordPress builds",
      "Mobile-first responsive design",
      "Conversion rate optimization (CRO)",
      "Lightning-fast page speeds",
    ],
    cta: "Get a Free Audit",
  },
  {
    title: "Paid Ads Management",
    description:
      "Data-driven campaigns across Facebook, Instagram, and Google to acquire customers profitably and scale your revenue predictably.",
    icon: Megaphone,
    benefits: [
      "Meta (FB/IG) & Google Ads",
      "Creative strategy & testing",
      "Advanced retargeting funnels",
      "Daily optimization & reporting",
    ],
    cta: "Scale Your Ads",
  },
  {
    title: "Brand Scaling Strategy",
    description:
      "A holistic approach to growing your business online. I align your website, ads, and email marketing to maximize customer lifetime value.",
    icon: TrendingUp,
    benefits: [
      "Full-funnel marketing strategy",
      "Email & SMS automation setup",
      "Offer creation & positioning",
      "Competitor analysis",
    ],
    cta: "Build a Strategy",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 sm:py-32 bg-ink relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-zinc-400 font-semibold tracking-widest uppercase text-xs mb-3">
            My Services
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl font-display">
            Everything you need to scale online
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-400 font-light">
            I don't just run ads or build websites. I build complete growth
            engines for ambitious brands.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col bg-zinc-900/30 border border-white/5 rounded-3xl p-8 hover:bg-zinc-900/80 transition-colors group"
              >
                <dt className="flex items-center gap-x-3 text-xl font-semibold leading-7 text-white font-display mb-4">
                  <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-white/5 text-zinc-300 group-hover:bg-white group-hover:text-black transition-colors">
                    <service.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  {service.title}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-400">
                  <p className="flex-auto mb-6 font-light">
                    {service.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {service.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-3 text-sm text-gray-300"
                      >
                        <CheckCircle2 className="h-5 w-5 text-zinc-500 shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto">
                    <a
                      href="#contact"
                      className="inline-flex w-full justify-center items-center gap-2 rounded-xl bg-white/5 px-4 py-3 text-sm font-semibold text-white hover:bg-white hover:text-black border border-white/10 transition-colors"
                    >
                      {service.cta}
                    </a>
                  </div>
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
