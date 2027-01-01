import React, { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineCalculator, HiOutlineInformationCircle, HiRefresh, HiTrendingUp } from 'react-icons/hi';

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

const DEFAULT_RATES = {
  rate24k: 7420,
  rate22k: 6800,
  rate18k: 5565,
  lastUpdated: 'Syncing live rate...',
  source: 'Live Spot (XAU/USD + FX)',
};

export default function GoldRates() {
  const [liveRates, setLiveRates] = useState(DEFAULT_RATES);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedKarat, setSelectedKarat] = useState('22K');
  const [grams, setGrams] = useState(25);

  const fetchRates = useCallback(async (force = false) => {
    setRefreshing(true);
    try {
      const res = await fetch(`${API_BASE}/api/gold/rates${force ? '?refresh=1' : ''}`);
      if (res.ok) {
        const data = await res.json();
        if (data?.rate24k) setLiveRates(data);
      }
    } catch {
      // Keep fallback
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchRates(false);
  }, [fetchRates]);

  const DEMO_RATES = [
    {
      karat: '24K',
      title: '24K Gold',
      purity: '999.9 Pure Bullion',
      rateValue: liveRates.rate24k,
      rate: `₹ ${Number(liveRates.rate24k).toLocaleString('en-IN')}`,
      unit: '/ gm',
      badge: 'Benchmark',
    },
    {
      karat: '22K',
      title: '22K Gold',
      purity: '916 Hallmarked Jewellery',
      rateValue: liveRates.rate22k,
      rate: `₹ ${Number(liveRates.rate22k).toLocaleString('en-IN')}`,
      unit: '/ gm',
      badge: 'Most Popular',
    },
    {
      karat: '18K',
      title: '18K Gold',
      purity: '750 Fine Jewellery',
      rateValue: liveRates.rate18k,
      rate: `₹ ${Number(liveRates.rate18k).toLocaleString('en-IN')}`,
      unit: '/ gm',
      badge: 'Standard',
    },
  ];

  const activeRate = DEMO_RATES.find((r) => r.karat === selectedKarat) || DEMO_RATES[1];
  const estimatedTotal = Math.round(activeRate.rateValue * (Number(grams) || 0));

  return (
    <section id="rates" className="relative py-20 sm:py-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl bg-[#111111] border border-[#D4AF37]/25 p-6 sm:p-10 lg:p-12 shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[#C0C0C0]/15">
            <div>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#D4AF37] mb-2">
                <HiTrendingUp className="w-4 h-4 animate-pulse" />
                <span>Live Gold Rates Today ({liveRates.source || 'Spot Benchmark'})</span>
              </div>
              <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl font-semibold text-white">
                Live Bullion &amp; Jewellery Rates
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-left md:text-right">
              <span className="inline-block px-3 py-1 rounded-full bg-[#171717] border border-[#C0C0C0]/25 text-xs text-[#E5E4E2]">
                Last Updated: {liveRates.lastUpdated}
              </span>
              <button
                type="button"
                onClick={() => fetchRates(true)}
                disabled={refreshing}
                className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#171717] border border-[#D4AF37]/40 text-xs text-[#E5C46B] hover:border-[#D4AF37] cursor-pointer disabled:opacity-60"
              >
                <HiRefresh className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
                <span>{refreshing ? 'Syncing...' : 'Refresh Live'}</span>
              </button>
            </div>
          </div>

          {/* 3 Rate Cards: 24K, 22K, 18K */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
            {DEMO_RATES.map((item, idx) => {
              const isSelected = item.karat === selectedKarat;
              return (
                <motion.button
                  key={item.karat}
                  type="button"
                  onClick={() => setSelectedKarat(item.karat)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className={`relative text-left rounded-2xl p-6 transition-all duration-300 cursor-pointer border ${
                    isSelected
                      ? 'bg-[#171717] border-[#D4AF37]/75 shadow-[0_10px_30px_rgba(212,175,55,0.12)]'
                      : 'bg-[#171717]/75 border-[#C0C0C0]/20 hover:border-[#D4AF37]/45'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#E5C46B]">
                      {item.title}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-full bg-[#0B0B0B] border border-[#D4AF37]/30 text-[#E5E4E2]">
                      {item.badge}
                    </span>
                  </div>

                  <p className="text-xs text-[#A7A9AC] mb-3">{item.purity}</p>

                  <div className="flex items-baseline gap-1.5">
                    <span className="font-['Cormorant_Garamond',serif] text-4xl font-bold text-white">
                      {item.rate}
                    </span>
                    <span className="text-sm text-[#A7A9AC]">{item.unit}</span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Interactive Payout Estimator */}
          <div className="mt-7 rounded-2xl bg-[#0B0B0B] border border-[#D4AF37]/25 p-5 sm:p-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex-1 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#E5C46B]">
                  <HiOutlineCalculator className="w-4 h-4 text-[#D4AF37]" />
                  <span>Instant Indicative Estimator ({selectedKarat})</span>
                </div>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="1"
                    max="250"
                    value={grams}
                    onChange={(e) => setGrams(Number(e.target.value))}
                    aria-label="Gold weight in grams"
                    className="flex-1 accent-[#D4AF37] cursor-pointer"
                  />
                  <div className="flex items-center gap-1.5 bg-[#171717] border border-[#C0C0C0]/25 rounded-xl px-3 py-1.5">
                    <input
                      type="number"
                      min="1"
                      max="1000"
                      value={grams}
                      onChange={(e) => setGrams(Math.max(1, Number(e.target.value) || 1))}
                      className="w-14 bg-transparent text-sm text-white font-semibold focus:outline-none text-right"
                    />
                    <span className="text-xs text-[#A7A9AC]">gm</span>
                  </div>
                </div>
              </div>

              <div className="lg:text-right lg:pl-8 lg:border-l border-[#C0C0C0]/15">
                <span className="block text-[11px] uppercase tracking-[0.2em] text-[#A7A9AC]">
                  Estimated Indicative Value
                </span>
                <motion.p
                  key={`${selectedKarat}-${grams}`}
                  initial={{ opacity: 0.5, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl font-bold text-[#E5C46B] mt-0.5"
                >
                  ₹ {estimatedTotal.toLocaleString('en-IN')}
                </motion.p>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-6 flex items-start gap-2.5 text-xs text-[#A7A9AC] bg-[#0B0B0B] border border-[#C0C0C0]/12 rounded-xl p-4">
            <HiOutlineInformationCircle className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-[#E5E4E2] font-medium">Rate Disclaimer:</strong>{' '}
              Displayed figures are sample indicative demo rates for reference only. Final payout is calculated against live bullion market benchmarks at the exact time of XRF purity verification.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
