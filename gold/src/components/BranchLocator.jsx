import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { HiExternalLink, HiLocationMarker, HiPhone, HiSearch } from 'react-icons/hi';

const BRANCHES = [
  {
    id: 'mumbai',
    city: 'Mumbai',
    name: 'Oddissey Flagship — Bandra Kurla Complex',
    address: 'Suite 402, Crest Tower, G Block BKC, Mumbai 400051 (Placeholder)',
    phone: '+91 98765 43210',
    hours: 'Mon – Sun: 10:00 AM – 8:00 PM',
    mapUrl: 'https://maps.google.com/?q=Bandra+Kurla+Complex+Mumbai',
  },
  {
    id: 'delhi',
    city: 'Delhi NCR',
    name: 'Oddissey Private Lounge — Connaught Place',
    address: '14 Inner Circle, Block B, Connaught Place, New Delhi 110001 (Placeholder)',
    phone: '+91 98765 43211',
    hours: 'Mon – Sun: 10:00 AM – 8:00 PM',
    mapUrl: 'https://maps.google.com/?q=Connaught+Place+New+Delhi',
  },
  {
    id: 'bengaluru',
    city: 'Bengaluru',
    name: 'Oddissey Exchange — Indiranagar',
    address: '72, 100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038 (Placeholder)',
    phone: '+91 98765 43212',
    hours: 'Mon – Sun: 10:00 AM – 8:00 PM',
    mapUrl: 'https://maps.google.com/?q=Indiranagar+Bengaluru',
  },
  {
    id: 'hyderabad',
    city: 'Hyderabad',
    name: 'Oddissey Atelier — Jubilee Hills',
    address: 'Road No. 36, Jubilee Hills, Hyderabad 500033 (Placeholder)',
    phone: '+91 98765 43213',
    hours: 'Mon – Sun: 10:00 AM – 8:00 PM',
    mapUrl: 'https://maps.google.com/?q=Jubilee+Hills+Hyderabad',
  },
];

export default function BranchLocator() {
  const [query, setQuery] = useState('');

  const filteredBranches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return BRANCHES;
    return BRANCHES.filter(
      (b) =>
        b.city.toLowerCase().includes(q) ||
        b.name.toLowerCase().includes(q) ||
        b.address.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section className="relative py-16 sm:py-20 bg-[#0B0B0B] border-y border-[#C0C0C0]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.28em] text-[#D4AF37] font-medium">
              Branch Locator
            </span>
            <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl font-semibold text-white mt-2">
              Find Our Nearest Branch
            </h2>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <HiSearch className="w-4 h-4 text-[#D4AF37] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by city (e.g. Mumbai)..."
              aria-label="Search branch by city"
              className="w-full pl-11 pr-4 py-3 rounded-full bg-[#111111] border border-[#C0C0C0]/25 text-sm text-white placeholder:text-[#A7A9AC] focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
        </div>

        {/* Branch Cards */}
        {filteredBranches.length === 0 ? (
          <div className="rounded-2xl bg-[#111111] border border-[#C0C0C0]/15 p-8 text-center text-sm text-[#B8B8B8]">
            No branches matched &ldquo;{query}&rdquo;. Try Mumbai, Delhi NCR, Bengaluru, or Hyderabad.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredBranches.map((branch, idx) => (
              <motion.div
                key={branch.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="flex flex-col justify-between rounded-2xl bg-[#111111] border border-[#C0C0C0]/18 hover:border-[#D4AF37]/55 p-6 transition-all duration-300"
              >
                <div>
                  <span className="inline-block text-[10px] uppercase tracking-[0.22em] text-[#E5C46B] px-2.5 py-0.5 rounded-full bg-[#D4AF37]/12 border border-[#D4AF37]/25 mb-3">
                    {branch.city}
                  </span>
                  <h3 className="font-['Cormorant_Garamond',serif] text-xl font-semibold text-white">
                    {branch.name}
                  </h3>
                  <div className="mt-3 flex items-start gap-2 text-xs text-[#B8B8B8] leading-relaxed">
                    <HiLocationMarker className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>{branch.address}</span>
                  </div>
                  <div className="mt-2.5 flex items-center gap-2 text-xs text-[#E5E4E2]">
                    <HiPhone className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                    <span>{branch.phone}</span>
                  </div>
                  <p className="mt-2 text-[11px] text-[#A7A9AC]">{branch.hours}</p>
                </div>

                <a
                  href={branch.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 pt-3.5 border-t border-[#C0C0C0]/12 inline-flex items-center justify-between text-xs uppercase tracking-wider text-[#E5C46B] hover:text-[#F2C75C] transition-colors"
                >
                  <span>Get Directions</span>
                  <HiExternalLink className="w-4 h-4" />
                </a>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
