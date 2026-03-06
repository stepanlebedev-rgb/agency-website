import { motion } from "motion/react";
import { Send } from "lucide-react";

export default function LeadCapture() {
  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-ink overflow-hidden"
    >
      <div className="absolute inset-0 bg-zinc-900/20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl font-display">
            Ready to scale your business?
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-400 font-light">
            Fill out the form below to get your free, custom growth plan. No
            commitment required.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-xl bg-zinc-900/50 backdrop-blur-xl border border-white/10 p-8 sm:p-10 rounded-3xl shadow-2xl"
        >
          <form action="#" method="POST" className="space-y-6">
            <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="name"
                  className="block text-sm font-medium leading-6 text-white"
                >
                  Full Name
                </label>
                <div className="mt-2">
                  <input
                    type="text"
                    name="name"
                    id="name"
                    autoComplete="name"
                    className="block w-full rounded-xl border-0 bg-white/5 py-3 px-4 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-white sm:text-sm sm:leading-6 transition-all"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium leading-6 text-white"
                >
                  Work Email
                </label>
                <div className="mt-2">
                  <input
                    type="email"
                    name="email"
                    id="email"
                    autoComplete="email"
                    className="block w-full rounded-xl border-0 bg-white/5 py-3 px-4 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-white sm:text-sm sm:leading-6 transition-all"
                    placeholder="john@company.com"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="company"
                  className="block text-sm font-medium leading-6 text-white"
                >
                  Company Name
                </label>
                <div className="mt-2">
                  <input
                    type="text"
                    name="company"
                    id="company"
                    className="block w-full rounded-xl border-0 bg-white/5 py-3 px-4 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-white sm:text-sm sm:leading-6 transition-all"
                    placeholder="Acme Corp"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="revenue"
                  className="block text-sm font-medium leading-6 text-white"
                >
                  Monthly Revenue
                </label>
                <div className="mt-2">
                  <select
                    id="revenue"
                    name="revenue"
                    className="block w-full rounded-xl border-0 bg-white/5 py-3 px-4 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-white sm:text-sm sm:leading-6 transition-all [&>option]:bg-zinc-900"
                  >
                    <option value="">Select an option</option>
                    <option value="under-10k">Under $10k</option>
                    <option value="10k-50k">$10k - $50k</option>
                    <option value="50k-100k">$50k - $100k</option>
                    <option value="over-100k">$100k+</option>
                  </select>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="problem"
                  className="block text-sm font-medium leading-6 text-white"
                >
                  Biggest Marketing Problem
                </label>
                <div className="mt-2">
                  <textarea
                    name="problem"
                    id="problem"
                    rows={4}
                    className="block w-full rounded-xl border-0 bg-white/5 py-3 px-4 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-white sm:text-sm sm:leading-6 transition-all resize-none"
                    placeholder="e.g., We get traffic but no sales, or our ad costs are too high..."
                  />
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 text-base font-semibold text-black shadow-sm hover:bg-gray-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-all"
              >
                Get Your Free Growth Plan
                <Send className="w-5 h-5" />
              </button>
            </div>

            <p className="text-center text-sm text-zinc-300 mt-4 font-medium">
              ⚡ I respond to all inquiries within 2 hours.
            </p>
            
            <p className="text-center text-xs text-gray-500 mt-2">
              I respect your privacy. No spam, ever.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
