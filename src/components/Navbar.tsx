import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-ink/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex items-center justify-center h-20">
          <div className="hidden md:flex items-baseline space-x-8">
            <a
              href="/#services"
              className="text-gray-300 hover:text-white transition-colors px-3 py-2 rounded-md text-sm font-medium"
            >
              Services
            </a>
            <a
              href="/#roi"
              className="text-gray-300 hover:text-white transition-colors px-3 py-2 rounded-md text-sm font-medium"
            >
              The ROI
            </a>
            <a
              href="/#how-it-works"
              className="text-gray-300 hover:text-white transition-colors px-3 py-2 rounded-md text-sm font-medium"
            >
              Process
            </a>
            <a
              href="/#about"
              className="text-gray-300 hover:text-white transition-colors px-3 py-2 rounded-md text-sm font-medium"
            >
              About
            </a>
            <a
              href="/#contact"
              className="bg-white hover:bg-gray-200 text-black px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.2)]"
            >
              Book a Call
            </a>
          </div>
          <div className="absolute right-0 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/10 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <X className="block h-6 w-6" />
              ) : (
                <Menu className="block h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-ink border-b border-white/10"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a
              href="/#services"
              onClick={() => setIsOpen(false)}
              className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
            >
              Services
            </a>
            <a
              href="/#roi"
              onClick={() => setIsOpen(false)}
              className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
            >
              The ROI
            </a>
            <a
              href="/#how-it-works"
              onClick={() => setIsOpen(false)}
              className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
            >
              Process
            </a>
            <a
              href="/#about"
              onClick={() => setIsOpen(false)}
              className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
            >
              About
            </a>
            <a
              href="/#contact"
              onClick={() => setIsOpen(false)}
              className="bg-white text-black block px-3 py-2 rounded-md text-base font-medium mt-4 text-center"
            >
              Book a Call
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
