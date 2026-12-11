import React from 'react';

function getDivisionHref(target) {
  if (typeof window === 'undefined') return target === 'intro' ? '/' : `/${target}/`;
  const { hostname, protocol } = window.location;

  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    const portMap = { intro: 5173, salon: 5174, gold: 5175, tech: 5176 };
    const currentPort = window.location.port;
    if (currentPort && currentPort !== '4173' && currentPort !== '8888') {
      return `http://${hostname}:${portMap[target]}`;
    }
    return target === 'intro' ? '/' : `/${target}/`;
  }

  if (!hostname.endsWith('netlify.app')) {
    const rootDomain = hostname.replace(/^(www|salon|gold|tech)\./, '');
    return target === 'intro'
      ? `${protocol}//${rootDomain}`
      : `${protocol}//${target}.${rootDomain}`;
  }

  return target === 'intro' ? '/' : `/${target}/`;
}

const SITES = [
  { id: 'intro', label: 'Oddissey Hub' },
  { id: 'salon', label: 'Salon' },
  { id: 'gold', label: 'Gold' },
  { id: 'tech', label: 'Tech' },
];

export default function DivisionSwitcher({ current = 'salon', monochrome = false, onNavigate }) {
  const handleClick = (site) => {
    if (site.id === current) return;
    const url = getDivisionHref(site.id);
    if (onNavigate) {
      onNavigate(site.label, url);
    } else {
      window.location.href = url;
    }
  };

  return (
    <div className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-[#111111]/90 border border-white/12">
      {SITES.map((site) => {
        const active = site.id === current;
        return (
          <button
            key={site.id}
            type="button"
            onClick={() => handleClick(site)}
            disabled={active}
            className={`px-3 py-1 rounded-full text-[11px] tracking-wider uppercase transition-all duration-300 ${
              active
                ? monochrome
                  ? 'bg-white text-[#050505] font-semibold cursor-default'
                  : 'bg-gradient-to-r from-[#D4AF37] to-[#F5D477] text-[#050505] font-semibold cursor-default'
                : 'text-[#A7A9AC] hover:text-white cursor-pointer'
            }`}
          >
            {site.label}
          </button>
        );
      })}
    </div>
  );
}
