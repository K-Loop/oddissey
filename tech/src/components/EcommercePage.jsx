import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaDesktop, FaPlus, FaServer, FaShoppingBag, FaTv, FaVolumeUp, FaWhatsapp } from 'react-icons/fa';
import { HiArrowLeft, HiMinus, HiSearch, HiTrash, HiX } from 'react-icons/hi';
import { STORE_CATEGORIES, STORE_PRODUCTS, TECH_IMAGES } from '../data/techData';
import { buildWhatsAppUrl } from './Navbar';

const CATEGORY_FALLBACK = {
  'Smart TVs': { image: TECH_IMAGES.tvOledImg, icon: FaTv },
  'PC Cabinets': { image: TECH_IMAGES.pcCaseImg, icon: FaServer },
  Speakers: { image: TECH_IMAGES.speakerImg, icon: FaVolumeUp },
  'Electronic Items': { image: TECH_IMAGES.pcSetupImg, icon: FaDesktop },
};

export default function EcommercePage({
  bag,
  onAddToBag,
  onUpdateQty,
  onRemoveFromBag,
  onClearBag,
  onBackHome,
  onSwitchToService,
}) {
  const [products, setProducts] = useState(STORE_PRODUCTS);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [bagOpen, setBagOpen] = useState(false);

  useEffect(() => {
    const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    fetch(`${apiBase}/api/tech/products`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const mapped = data
            .filter((item) => item.inStock !== false)
            .map((item) => {
              const localMatch = STORE_PRODUCTS.find((p) => p.id === item.id || p.sku === item.sku);
              const fb = CATEGORY_FALLBACK[item.category] || CATEGORY_FALLBACK['Electronic Items'];
              return {
                ...item,
                price: `₹ ${Number(item.priceValue).toLocaleString('en-IN')}`,
                image: localMatch?.image || fb.image,
                icon: localMatch?.icon || fb.icon,
              };
            });
          setProducts(mapped);
        }
      })
      .catch(() => {});
  }, []);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = products.filter((p) => {
      const matchCat = category === 'All' || p.category === category;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.spec.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });

    if (sortBy === 'low') {
      list = [...list].sort((a, b) => a.priceValue - b.priceValue);
    } else if (sortBy === 'high') {
      list = [...list].sort((a, b) => b.priceValue - a.priceValue);
    }
    return list;
  }, [category, search, sortBy]);

  const bagCount = bag.reduce((sum, item) => sum + item.qty, 0);
  const bagTotal = bag.reduce((sum, item) => sum + item.priceValue * item.qty, 0);

  const bagWhatsAppMessage = () => {
    const lines = bag.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} (${item.sku}) x ${item.qty} = ₹ ${(
          item.priceValue * item.qty
        ).toLocaleString('en-IN')}`
    );
    return `Hello Oddissey Tech! I would like to enquire / order the following items:\n\n${lines.join(
      '\n'
    )}\n\nIndicative Total: ₹ ${bagTotal.toLocaleString('en-IN')}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      className="min-h-screen bg-[#050505] text-white pt-24 pb-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Breadcrumb & Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/12">
          <div>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#A7A9AC] hover:text-white transition-colors mb-3 cursor-pointer"
            >
              <HiArrowLeft className="w-4 h-4" />
              <span>Back to Split Home</span>
            </button>
            <h1 className="font-['Cormorant_Garamond',serif] text-4xl sm:text-5xl lg:text-6xl font-semibold text-white">
              Oddissey <span className="italic font-medium text-[#C0C0C0]">Electronics Store</span>
            </h1>
            <p className="mt-2 text-sm text-[#B8B8B8] font-light">
              Smart TVs, PC Cabinets, Speakers &amp; Electronic Essentials &mdash; Instant WhatsApp Ordering.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onSwitchToService}
              className="px-4 py-2.5 rounded-full border border-white/25 text-xs uppercase tracking-wider text-white hover:bg-white hover:text-[#050505] transition-colors cursor-pointer"
            >
              Laptop Repair Lab
            </button>
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#050505] text-xs font-semibold uppercase tracking-wider hover:bg-[#E5E4E2] transition-colors cursor-pointer"
            >
              <FaShoppingBag className="w-3.5 h-3.5" />
              <span>Inquiry Bag ({bagCount})</span>
            </button>
          </div>
        </div>

        {/* Search, Category Filter & Sort Bar */}
        <div className="py-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {STORE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  category === cat
                    ? 'bg-white text-[#050505]'
                    : 'bg-[#111111] border border-white/12 text-[#A7A9AC] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <HiSearch className="w-4 h-4 text-[#A7A9AC] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search TV, cabinet, speaker..."
                className="w-full sm:w-64 pl-10 pr-4 py-2 rounded-full bg-[#111111] border border-white/15 text-xs text-white placeholder:text-[#A7A9AC] focus:outline-none focus:border-white/50"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="px-4 py-2 rounded-full bg-[#111111] border border-white/15 text-xs text-white focus:outline-none focus:border-white/50"
            >
              <option value="featured">Sort: Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* E-Commerce Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl bg-[#111111] border border-white/12 p-12 text-center text-sm text-[#A7A9AC]">
            No electronics matched &ldquo;{search}&rdquo;. Try clearing your filter.
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredProducts.map((product, idx) => {
              const Icon = product.icon;
              return (
                <motion.div
                  layout
                  key={product.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.03 }}
                  whileHover={{ y: -5 }}
                  className="group rounded-2xl bg-[#111111] border border-white/12 hover:border-white/45 p-6 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-full bg-[#171717] border border-white/15 text-[#E5E4E2]">
                        {product.badge}
                      </span>
                      <span className="text-[10px] font-mono text-[#A7A9AC]">{product.sku}</span>
                    </div>

                    {/* Visual Hardware Showcase with Real Photo */}
                    <div className="relative h-40 rounded-xl overflow-hidden bg-[#050505] border border-white/10 mb-5 group-hover:border-white/30 transition-colors">
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="w-full h-full object-cover opacity-85 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent" />
                      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#E5E4E2]">
                        <span>{product.brand}</span>
                        <Icon className="w-3.5 h-3.5 text-white" />
                      </div>
                    </div>

                    <h3 className="text-base font-semibold text-white leading-snug">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#A7A9AC] leading-relaxed font-light">
                      {product.spec}
                    </p>
                    <p className="mt-2 text-[11px] text-[#E5E4E2]/80">{product.warranty}</p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/10 space-y-3">
                    <div className="flex items-baseline justify-between">
                      <span className="text-lg font-bold text-white">{product.price}</span>
                      <span className="text-[10px] uppercase tracking-wider text-[#A7A9AC]">
                        In Stock
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onAddToBag(product);
                          setBagOpen(true);
                        }}
                        className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full border border-white/25 text-xs font-medium text-white hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <FaPlus className="w-2.5 h-2.5" />
                        <span>Add to Bag</span>
                      </button>

                      <a
                        href={buildWhatsAppUrl(
                          `Hello Oddissey Tech! I would like to enquire about ${product.name} (${product.sku}) listed at ${product.price}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-white text-[#050505] text-xs font-semibold hover:bg-[#E5E4E2] transition-colors"
                      >
                        <FaWhatsapp className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>

      {/* Slide-Over WhatsApp Inquiry Bag Drawer */}
      <AnimatePresence>
        {bagOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBagOpen(false)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex justify-end"
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#0B0B0B] border-l border-white/15 h-full flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div>
                    <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-white">
                      WhatsApp Inquiry Bag
                    </h2>
                    <p className="text-xs text-[#A7A9AC]">
                      Send your selected electronics in one WhatsApp message.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setBagOpen(false)}
                    aria-label="Close inquiry bag"
                    className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-[#A7A9AC] hover:text-white cursor-pointer"
                  >
                    <HiX className="w-4 h-4" />
                  </button>
                </div>

                {bag.length === 0 ? (
                  <p className="py-12 text-center text-sm text-[#A7A9AC]">
                    Your inquiry bag is empty. Add TVs, cabinets, or speakers to request a bundle quote.
                  </p>
                ) : (
                  <div className="mt-4 space-y-3 max-h-[58vh] overflow-y-auto pr-1">
                    {bag.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl bg-[#111111] border border-white/12 p-3.5 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-white truncate">{item.name}</p>
                          <p className="text-xs text-[#A7A9AC]">
                            {item.price} &bull; {item.sku}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, item.qty - 1)}
                            aria-label="Decrease quantity"
                            className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center text-xs text-white cursor-pointer"
                          >
                            <HiMinus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-semibold w-4 text-center">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, item.qty + 1)}
                            aria-label="Increase quantity"
                            className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center text-xs text-white cursor-pointer"
                          >
                            <FaPlus className="w-2.5 h-2.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemoveFromBag(item.id)}
                            aria-label="Remove item"
                            className="ml-1 text-[#A7A9AC] hover:text-white cursor-pointer"
                          >
                            <HiTrash className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {bag.length > 0 && (
                <div className="pt-4 border-t border-white/10 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#A7A9AC]">Indicative Total</span>
                    <span className="text-xl font-bold text-white">
                      ₹ {bagTotal.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <a
                    href={buildWhatsAppUrl(bagWhatsAppMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-white text-[#050505] text-sm font-semibold hover:bg-[#E5E4E2] transition-colors"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                    <span>Send Enquiry on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={onClearBag}
                    className="w-full py-2 text-xs text-[#A7A9AC] hover:text-white cursor-pointer"
                  >
                    Clear Bag
                  </button>
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
