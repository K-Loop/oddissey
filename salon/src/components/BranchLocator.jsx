import React, { useEffect, useState } from 'react';
import { HiExternalLink, HiLocationMarker, HiPhone } from 'react-icons/hi';

const DEFAULT_SALON_BRANCHES = [
  {
    id: 'sal-ashok-nagar',
    city: 'Chennai',
    name: 'Oddissey Salon — Ashok Nagar',
    address: 'Ashok Nagar, Chennai, Tamil Nadu',
    phone: '+91 79715 49236',
    hours: 'Tue - Sun: 10:00 AM - 8:00 PM',
    mapUrl: 'https://maps.app.goo.gl/61xtsaZFfZjsvSTv8',
  },
  {
    id: 'sal-mandaveli',
    city: 'Chennai',
    name: 'Oddissey Salon — Mandaveli',
    address: 'Mandaveli, Chennai, Tamil Nadu',
    phone: '+91 79715 49236',
    hours: 'Tue - Sun: 10:00 AM - 8:00 PM',
    mapUrl: 'https://maps.app.goo.gl/999Ns4KzVpNuCRsr7',
  },
  {
    id: 'sal-west-mambalam',
    city: 'Chennai',
    name: 'Oddissey Salon — West Mambalam',
    address: 'West Mambalam, Chennai, Tamil Nadu',
    phone: '+91 79715 49236',
    hours: 'Tue - Sun: 10:00 AM - 8:00 PM',
    mapUrl: 'https://maps.app.goo.gl/6eFLpCeMZ8xjwngw6',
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
    const raw = localStorage.getItem('oddissey_admin_demo_db_v2');
    if (!raw) return DEFAULT_SALON_BRANCHES;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed?.salon?.branches) && parsed.salon.branches.length > 0) {
      return parsed.salon.branches;
    }
  } catch {
    // Fallback
  }
  return DEFAULT_SALON_BRANCHES;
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
    <section id="branches" className="relative py-20 bg-[#0B0B0B] border-t border-[#D4A017]/15">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.28em] text-[#D4A017] font-medium">
            Our Lounges ({branches.length})
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mt-2">
            Visit Oddissey <span className="text-[#F5D477] italic">Branches</span>
          </h2>
          <p className="mt-3 text-sm text-[#A7A9AC] font-light">
            Step into our grooming lounges with live map directions.
          </p>
        </div>

        <div className={`grid ${gridColsClass} gap-6`}>
          {branches.map((branch) => {
            const embedUrl = getEmbedUrl(branch.mapUrl, branch.address);
            const directUrl = getDirectUrl(branch.mapUrl, branch.address);
            return (
              <div
                key={branch.id}
                className="rounded-2xl bg-[#121212] border border-[#D4A017]/20 hover:border-[#D4A017]/55 overflow-hidden flex flex-col justify-between transition-all duration-300"
              >
                <div className="p-6">
                  <span className="inline-block text-[10px] uppercase tracking-[0.22em] text-[#F5D477] px-2.5 py-0.5 rounded-full bg-[#D4A017]/12 border border-[#D4A017]/25 mb-3">
                    {branch.city}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-white">{branch.name}</h3>
                  <div className="mt-3 flex items-start gap-2 text-xs text-[#B8B8B8] leading-relaxed">
                    <HiLocationMarker className="w-4 h-4 text-[#D4A017] shrink-0 mt-0.5" />
                    <span>{branch.address}</span>
                  </div>
                  <div className="mt-2.5 flex items-center gap-2 text-xs text-[#E5E4E2]">
                    <HiPhone className="w-3.5 h-3.5 text-[#D4A017] shrink-0" />
                    <span>{branch.phone}</span>
                  </div>
                  <p className="mt-2 text-[11px] text-[#A7A9AC]">
                    {branch.hours || 'Tue - Sun: 10:00 AM - 8:00 PM'}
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
                    className="px-6 py-3.5 border-t border-white/10 flex items-center justify-between text-xs uppercase tracking-wider text-[#F5D477] hover:text-white bg-[#080808] transition-colors"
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
