import React, { useEffect, useState } from 'react';
import { HiExternalLink, HiLocationMarker, HiPhone } from 'react-icons/hi';

const DEFAULT_TECH_BRANCHES = [
  {
    id: 'tech-br-1',
    city: 'Bengaluru',
    name: 'Oddissey Tech Lab & Store — Koramangala',
    address: '80 Feet Road, 4th Block Koramangala, Bengaluru 560034',
    phone: '+91 98765 02001',
    hours: 'Mon - Sun: 10:00 AM - 8:30 PM',
    mapUrl: 'https://maps.google.com/?q=12.9352,77.6245',
  },
  {
    id: 'tech-br-2',
    city: 'Hyderabad',
    name: 'Oddissey Tech Hub — Madhapur',
    address: 'Hitech City Main Road, Madhapur, Hyderabad 500081',
    phone: '+91 98765 02002',
    hours: 'Mon - Sun: 10:00 AM - 8:30 PM',
    mapUrl: 'https://maps.google.com/?q=17.4483,78.3915',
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
    if (!raw) return DEFAULT_TECH_BRANCHES;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed?.tech?.branches) && parsed.tech.branches.length > 0) {
      return parsed.tech.branches;
    }
  } catch {
    // Fallback
  }
  return DEFAULT_TECH_BRANCHES;
}

export default function BranchLocator() {
  const [branches, setBranches] = useState(() => loadBranches());

  useEffect(() => {
    const sync = () => setBranches(loadBranches());
    window.addEventListener('storage', sync);
    window.addEventListener('focus', sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('focus', sync);
    };
  }, []);

  const gridColsClass =
    branches.length <= 1
      ? 'grid-cols-1 max-w-2xl mx-auto'
      : branches.length === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section id="branches" className="relative py-20 bg-[#0B0B0B] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.28em] text-[#A7A9AC] font-medium">
              Store &amp; Repair Centers ({branches.length})
            </span>
            <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mt-2">
              Oddissey Tech <span className="italic font-medium text-[#C0C0C0]">Branches</span>
            </h2>
          </div>
          <p className="text-sm text-[#A7A9AC] font-light max-w-md">
            Drop off your laptop or TV for chip-level diagnostics, or experience AE Smart TVs &amp; audio gear in person.
          </p>
        </div>

        <div className={`grid ${gridColsClass} gap-6`}>
          {branches.map((branch) => {
            const embedUrl = getEmbedUrl(branch.mapUrl, branch.address);
            const directUrl = getDirectUrl(branch.mapUrl, branch.address);
            return (
              <div
                key={branch.id}
                className="rounded-2xl bg-[#111111] border border-white/12 hover:border-white/40 overflow-hidden flex flex-col justify-between transition-all duration-300"
              >
                <div className="p-6">
                  <span className="inline-block text-[10px] uppercase tracking-[0.22em] text-white px-2.5 py-0.5 rounded-full bg-white/10 border border-white/20 mb-3">
                    {branch.city}
                  </span>
                  <h3 className="font-['Cormorant_Garamond',serif] text-xl font-semibold text-white">
                    {branch.name}
                  </h3>
                  <div className="mt-3 flex items-start gap-2 text-xs text-[#B8B8B8] leading-relaxed">
                    <HiLocationMarker className="w-4 h-4 text-white shrink-0 mt-0.5" />
                    <span>{branch.address}</span>
                  </div>
                  <div className="mt-2.5 flex items-center gap-2 text-xs text-[#E5E4E2]">
                    <HiPhone className="w-3.5 h-3.5 text-white shrink-0" />
                    <span>{branch.phone}</span>
                  </div>
                  <p className="mt-2 text-[11px] text-[#A7A9AC]">
                    {branch.hours || 'Mon - Sun: 10:00 AM - 8:30 PM'}
                  </p>
                </div>

                <div>
                  {embedUrl && (
                    <div className="border-t border-white/10">
                      <iframe
                        title={`Map for ${branch.name}`}
                        src={embedUrl}
                        loading="lazy"
                        className="w-full h-44 border-0 grayscale contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>
                  )}
                  <a
                    href={directUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 border-t border-white/10 flex items-center justify-between text-xs uppercase tracking-wider text-white hover:bg-white hover:text-[#050505] bg-[#050505] transition-colors"
                  >
                    <span>Open in Google Maps</span>
                    <HiExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
