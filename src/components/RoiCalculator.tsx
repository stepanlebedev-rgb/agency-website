import { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, TrendingUp, DollarSign, Users } from 'lucide-react';

export default function RoiCalculator() {
  const [adSpend, setAdSpend] = useState<number>(3000);
  const [aov, setAov] = useState<number>(150);
  const [margin, setMargin] = useState<number>(60);
  const [roas, setRoas] = useState<number>(3);

  // Calculations
  const revenue = adSpend * roas;
  const grossProfit = revenue * (margin / 100);
  const netProfit = grossProfit - adSpend;
  const yearlyProfit = netProfit * 12;
  const newCustomers = Math.floor(revenue / aov);

  return (
    <section id="roi" className="py-24 sm:py-32 bg-zinc-950 border-y border-white/5 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-12 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:items-center">
          
          {/* Left Side: The Value Proposition */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:pr-8"
          >
            <h2 className="text-xs font-semibold leading-7 text-zinc-400 uppercase tracking-widest flex items-center gap-2">
              <Calculator className="w-4 h-4" />
              Interactive ROI Calculator
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl font-display">
              Stop guessing. <br/>Start projecting.
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-400 font-light">
              Don't spend a dime on ads until you know the math works. Use this calculator to see exactly how much profit a dialed-in ad campaign and optimized website can generate for your business.
            </p>
            
            <div className="mt-10 space-y-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white font-display">Average Minimum ROI: 3x</h3>
                  <p className="mt-2 text-sm text-gray-400 font-light">
                    While results vary, a 300% Return on Ad Spend (ROAS) is our baseline target for optimized ecommerce and local funnels.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10">
                    <DollarSign className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white font-display">Profit, Not Just Revenue</h3>
                  <p className="mt-2 text-sm text-gray-400 font-light">
                    Vanity metrics don't pay the bills. We calculate your actual take-home profit after ad spend and product costs.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: The Calculator */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-1 bg-gradient-to-b from-white/20 to-transparent rounded-[2rem] blur-lg opacity-20 pointer-events-none" />
            
            <div className="relative bg-ink border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl">
              <div className="space-y-6">
                
                {/* Inputs */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-medium text-white">Monthly Ad Spend</label>
                    <span className="text-sm text-zinc-400">${adSpend.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" 
                    min="500" 
                    max="20000" 
                    step="500"
                    value={adSpend} 
                    onChange={(e) => setAdSpend(Number(e.target.value))}
                    className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-white"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-medium text-white">Average Order Value (Sale Price)</label>
                    <span className="text-sm text-zinc-400">${aov.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" 
                    min="20" 
                    max="2000" 
                    step="10"
                    value={aov} 
                    onChange={(e) => setAov(Number(e.target.value))}
                    className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-white"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-medium text-white">Profit Margin (After Product Cost)</label>
                    <span className="text-sm text-zinc-400">{margin}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="10" 
                    max="95" 
                    step="5"
                    value={margin} 
                    onChange={(e) => setMargin(Number(e.target.value))}
                    className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-white"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-medium text-white">Expected ROAS (Return on Ad Spend)</label>
                    <span className="text-sm text-zinc-400">{roas}x</span>
                  </div>
                  <input 
                    type="range" 
                    min="1.5" 
                    max="10" 
                    step="0.5"
                    value={roas} 
                    onChange={(e) => setRoas(Number(e.target.value))}
                    className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-white"
                  />
                </div>

              </div>

              {/* Results */}
              <div className="mt-8 pt-8 border-t border-white/10">
                <div className="grid grid-cols-2 gap-6">
                  
                  <div className="col-span-2 sm:col-span-1">
                    <p className="text-sm text-zinc-400 mb-1">Monthly Net Profit</p>
                    <p className={`text-4xl font-display font-bold tracking-tight ${netProfit >= 0 ? 'text-white' : 'text-red-400'}`}>
                      ${netProfit.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </p>
                  </div>
                  
                  <div className="col-span-2 sm:col-span-1">
                    <p className="text-sm text-zinc-400 mb-1">Yearly Net Profit</p>
                    <p className={`text-4xl font-display font-bold tracking-tight ${yearlyProfit >= 0 ? 'text-white' : 'text-red-400'}`}>
                      ${yearlyProfit.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </p>
                  </div>

                  <div className="col-span-2 flex items-center justify-between bg-white/5 rounded-xl p-4 border border-white/5">
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-zinc-400" />
                      <span className="text-sm font-medium text-white">New Clients / Month</span>
                    </div>
                    <span className="text-xl font-bold text-white font-display">+{newCustomers}</span>
                  </div>

                </div>
              </div>

              <div className="mt-8">
                <a 
                  href="#contact" 
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 text-base font-semibold text-black shadow-sm hover:bg-gray-200 transition-all"
                >
                  Make This Your Reality
                </a>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
