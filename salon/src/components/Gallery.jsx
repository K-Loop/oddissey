import React, { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import menFade from '../assets/men-fade.jpg';
import menShave from '../assets/men-shave.jpg';
import menBeard from '../assets/men-beard.jpg';
import menHaircut from '../assets/men-haircut.jpg';
import menStyling from '../assets/men-styling.jpg';
import menGroom from '../assets/men-groom.jpg';
import { useReveal } from '../hooks/useReveal';

const GALLERY_ITEMS = [
  {
    id: 'fade',
    src: menFade,
    title: 'Skin Fade & Taper',
    category: 'Signature Haircuts',
  },
  {
    id: 'beard',
    src: menBeard,
    title: 'Precision Beard Sculpt',
    category: 'Beard Artistry',
  },
  {
    id: 'shave',
    src: menShave,
    title: 'Straight-Razor Shave',
    category: 'Hot-Towel Ritual',
  },
  {
    id: 'haircut',
    src: menHaircut,
    title: 'Tailored Scissor Cut',
    category: 'Master Barbering',
  },
  {
    id: 'styling',
    src: menStyling,
    title: 'Classic Gentleman Styling',
    category: 'Hair & Beard',
  },
  {
    id: 'groom',
    src: menGroom,
    title: 'Executive & Groom Look',
    category: 'Event Styling',
  },
];

function loadSalonGallery() {
  try {
    const raw = localStorage.getItem('oddissey_admin_demo_db_v2');
    if (!raw) return GALLERY_ITEMS;
    const parsed = JSON.parse(raw);
    const adminGallery = parsed?.salon?.gallery;
    if (!Array.isArray(adminGallery) || adminGallery.length === 0) return GALLERY_ITEMS;
    const normalized = adminGallery.map((g) => ({
      id: g.id,
      src: g.image || menFade,
      title: g.title,
      category: g.category,
    }));
    GALLERY_ITEMS.forEach((base) => {
      if (!normalized.some((n) => n.title === base.title)) normalized.push(base);
    });
    return normalized;
  } catch {
    return GALLERY_ITEMS;
  }
}

export default function Gallery() {
  const [sectionRef, isVisible] = useReveal();
  const [items, setItems] = useState(() => loadSalonGallery());
  const [lightboxItem, setLightboxItem] = useState(null);

  useEffect(() => {
    const sync = () => setItems(loadSalonGallery());
    window.addEventListener('storage', sync);
    window.addEventListener('focus', sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('focus', sync);
    };
  }, []);

  return (
    <section id="gallery" className="relative py-20 sm:py-24 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div
          ref={sectionRef}
          className={`transition-all duration-700 ${
            isVisible ? 'reveal-visible' : 'reveal-hidden'
          }`}
        >
          <div className="text-center max-w-xl mx-auto mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-4 mb-3">
              <span className="w-10 h-px bg-[#D4A017]/60" />
              <span className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-gold-gradient">
                Our Gallery
              </span>
              <span className="w-10 h-px bg-[#D4A017]/60" />
            </div>
            <p className="text-sm text-[#B8B2A6] tracking-wide font-light">
              A glimpse of our craft
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                style={{ transitionDelay: `${idx * 50}ms` }}
                className="group relative aspect-square overflow-hidden rounded-xl sm:rounded-2xl bg-[#121212] border border-[#D4A017]/20 hover:border-[#F5D477]/65 transition-all duration-400 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017]"
              >
                <img
                  src={item.src}
                  alt={`${item.title} — ${item.category}`}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3.5 text-left">
                  <div className="self-end w-7 h-7 rounded-full bg-[#080808]/75 border border-[#D4A017]/40 flex items-center justify-center text-[#F5D477]">
                    <Expand className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#D4A017]">
                      {item.category}
                    </span>
                    <span className="block font-serif text-base font-medium text-white leading-tight mt-0.5">
                      {item.title}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/88 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-xl w-full rounded-2xl overflow-hidden bg-[#121212] border border-[#D4A017]/35 shadow-[0_24px_70px_rgba(0,0,0,0.9)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close image preview"
              className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-[#080808]/80 border border-[#D4A017]/40 flex items-center justify-center text-[#F5D477] hover:bg-[#D4A017] hover:text-[#080808] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={lightboxItem.src}
              alt={lightboxItem.title}
              className="w-full max-h-[75vh] object-cover"
            />
            <div className="px-6 py-4 flex items-center justify-between border-t border-white/8">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4A017]">
                  {lightboxItem.category}
                </p>
                <p className="font-serif text-xl font-medium text-white">
                  {lightboxItem.title}
                </p>
              </div>
              <span className="text-xs text-[#B8B2A6]">Oddissey Atelier</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
