import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { HiExternalLink, HiLocationMarker, HiPhone, HiSearch } from 'react-icons/hi';

const DEFAULT_GOLD_BRANCHES = [
  {
    id: 'mumbai',
    city: 'Mumbai',
    name: 'Oddissey Flagship — Bandra Kurla Complex',
    address: 'Suite 402, Crest Tower, G Block BKC, Mumbai 400051',
    phone: '+91 98765 43210',
    hours: 'Mon – Sun: 10:00 AM – 8:00 PM',
    mapUrl: 'https://maps.google.com/?q=19.0653,72.8682',
  },
  {
    id: 'delhi',
    city: 'Delhi NCR',
    name: 'Oddissey Private Lounge — Connaught Place',
    address: '14 Inner Circle, Block B, Connaught Place, New Delhi 110001',
    phone: '+91 98765 43211',
    hours: 'Mon – Sun: 10:00 AM – 8:00 PM',
    mapUrl: 'https://maps.google.com/?q=28.6315,77.2167',
  },
  {
    id: 'bengaluru',
    city: 'Bengaluru',
    name: 'Oddissey Exchange — Indiranagar',
    address: '72, 100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
    phone: '+91 98765 43212',
    hours: 'Mon – Sun: 10:00 AM – 8:00 PM',
    mapUrl: 'https://maps.google.com/?q=12.9784,77.6408',
  },
];

function extractMapQuery(mapUrl = '', fallbackAddress = '') {
  const raw = String(mapUrl || '').trim();
  if (!raw) return String(fallbackAddress || '').trim();
  const rawCoords = raw.match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
  if (rawCoords) return `${rawCoords[1]},${rawCoords[2]}`;
  const atCoords = raw.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
  if (atCoords) return `${atCoords[1]},${atCoords[2]}`;
  const bangCoords = raw.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/);
  if (bangCoords) return `${bangCoords[1]},${bangCoords[2]}`;
  try {
    const parsed = new URL(raw);
    const qParam = parsed.searchParams.get('q') || parsed.searchParams.get('query') || parsed.searchParams.get('ll');
    if (qParam) return qParam;
    const placeMatch = parsed.pathname.match(/\/place\/([^/]+)/);
    if (placeMatch) return decodeURIComponent(placeMatch[1].replace(/\+/g, ' '));
  } catch {
    return raw;
  }
  return String(fallbackAddress || raw).trim();
}

function getEmbedUrl(mapUrl, address) {
  const q = extractMapQuery(mapUrl, address);
  return q ? `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=15&output=embed` : '';
}

function getDirectUrl(mapUrl, address) {
  const raw = String(mapUrl || '').trim();
  if (raw.startsWith('http://') || raw.startsWith('https://')) return raw;
  return `https://maps.google.com/?q=${encodeURIComponent(extractMapQuery(raw, address))}`;
}

function loadBranches() {
  try {
    const raw = localStorage.getItem('oddissey_admin_demo_db_v1');
    if (!raw) return DEFAULT_GOLD_BRANCHES;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed?.gold?.branches) && parsed.gold.branches.length > 0) {
      return parsed.gold.branches;
    }
  } catch {
    // Fallback
  }
  return DEFAULT_GOLD_BRANCHES;
}

export default function BranchLocator() {
  const [branches, setBranches] = useState(() => loadBranches());
  const [query, setQuery] = useState('');

  useEffect(() => {
    const sync = () => setBranches(loadBranches());
    window.addEventListener('storage', sync);
    window.addEventListener('focus', sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('focus', sync);
    };
  }, []);

  const filteredBranches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return branches;
    return branches.filter(
      (b) =>
        (b.city || '').toLowerCase().includes(q) ||
        (b.name || '').toLowerCase().includes(q) ||
        (b.address || '').toLowerCase().includes(q)
    );
  }, [branches, query]);

  const gridColsClass =
    filteredBranches.length === 1
      ? 'grid-cols-1 max-w-2xl mx-auto'
      : filteredBranches.length === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : filteredBranches.length === 3
      ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';

  return (
    <section id="branches" className="relative py-16 sm:py-20 bg-[#0B0B0B] border-y border-[#C0C0C0]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.28em] text-[#D4AF37] font-medium">
              Branch Locator ({branches.length})
            </span>
            <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl font-semibold text-white mt-2">
              Find Our Nearest Branch
            </h2>
          </div>

          <div className="relative w-full md:w-80">
            <HiSearch className="w-4 h-4 text-[#D4AF37] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by city or branch..."
              aria-label="Search branch by city"
              className="w-full pl-11 pr-4 py-3 rounded-full bg-[#111111] border border-[#C0C0C0]/25 text-sm text-white placeholder:text-[#A7A9AC] focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
        </div>

        {filteredBranches.length === 0 ? (
          <div className="rounded-2xl bg-[#111111] border border-[#C0C0C0]/15 p-8 text-center text-sm text-[#B8B8B8]">
            No branches matched &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <div className={`grid ${gridColsClass} gap-5`}>
            {filteredBranches.map((branch, idx) => {
              const embedUrl = getEmbedUrl(branch.mapUrl, branch.address);
              const directUrl = getDirectUrl(branch.mapUrl, branch.address);
              return (
                <motion.div
                  key={branch.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  className="flex flex-col justify-between rounded-2xl bg-[#111111] border border-[#C0C0C0]/18 hover:border-[#D4AF37]/55 overflow-hidden transition-all duration-300"
                >
                  <div className="p-6">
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
                    <p className="mt-2 text-[11px] text-[#A7A9AC]">
                      {branch.hours || 'Mon – Sun: 10:00 AM – 8:00 PM'}
                    </p>
                  </div>

                  <div>
                    {embedUrl && (
                      <div className="border-t border-[#C0C0C0]/12">
                        <iframe
                          title={`Map for ${branch.name}`}
                          src={embedUrl}
                          loading="lazy"
                          className="w-full h-40 border-0 grayscale contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                          referrerPolicy="no-referrer-when-downgrade"
                        />
                      </div>
                    )}
                    <a
                      href={directUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3.5 border-t border-[#C0C0C0]/12 flex items-center justify-between text-xs uppercase tracking-wider text-[#E5C46B] hover:text-[#F2C75C] transition-colors bg-[#0B0B0B]"
                    >
                      <span>Open in Google Maps</span>
                      <HiExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
