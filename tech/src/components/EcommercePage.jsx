import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaDesktop, FaExpandAlt, FaPlus, FaServer, FaShoppingBag, FaTv, FaVolumeUp, FaWhatsapp } from 'react-icons/fa';
import { HiArrowLeft, HiMinus, HiSearch, HiTrash, HiX } from 'react-icons/hi';
import { STORE_CATEGORIES, STORE_PRODUCTS, TECH_IMAGES, TV_OS_TYPES } from '../data/techData';
import { buildWhatsAppUrl } from './Navbar';

function getCategoryIcon(category) {
  if (category?.includes('TV')) return FaTv;
  if (category?.includes('Cabinet')) return FaServer;
  if (category?.includes('Speaker') || category?.includes('Woofer')) return FaVolumeUp;
  return FaDesktop;
}

function loadStoreProducts() {
  try {
    const raw = localStorage.getItem('oddissey_admin_demo_db_v1');
    if (!raw) return STORE_PRODUCTS;
    const db = JSON.parse(raw);
    const adminItems = db?.tech?.products;
    if (!Array.isArray(adminItems) || adminItems.length === 0) return STORE_PRODUCTS;
    const byId = new Map(STORE_PRODUCTS.map((p) => [p.id, p]));
    const normalized = adminItems.map((p) => {
      const base = byId.get(p.id) || {};
      return {
        ...base,
        ...p,
        price: p.price || `₹ ${Number(p.priceValue || 0).toLocaleString('en-IN')}`,
        warranty: p.warranty || base.warranty || '1-Year Brand Warranty',
        badge: p.badge || base.badge || p.category,
        image: p.image || base.image || TECH_IMAGES.tvOledImg,
        icon: base.icon || getCategoryIcon(p.category),
      };
    });
    // Include any static catalog items not in admin demo seed
    STORE_PRODUCTS.forEach((sp) => {
      if (!normalized.some((n) => n.id === sp.id)) normalized.push(sp);
    });
    return normalized;
  } catch {
    return STORE_PRODUCTS;
  }
}

export default function EcommercePage({
  bag,
  onAddToBag,
  onUpdateQty,
  onRemoveFromBag,
  onClearBag,
  onBackHome,
  onSwitchToService,
  onSelectProduct,
}) {
  const [products, setProducts] = useState(() => loadStoreProducts());
  const [category, setCategory] = useState('All');
  const [tvOsFilter, setTvOsFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [bagOpen, setBagOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const sync = () => setProducts(loadStoreProducts());
    window.addEventListener('storage', sync);
    window.addEventListener('focus', sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('focus', sync);
    };
  }, []);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = products.filter((p) => {
      const matchCat = category === 'All' || p.category === category;
      const matchOs =
        tvOsFilter === 'All' ||
        (p.category === 'AE Smart TVs' && p.tvOs === tvOsFilter);
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.spec.toLowerCase().includes(q) ||
        (p.brand || '').toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchCat && matchOs && matchQuery;
    });

    if (sortBy === 'low') {
      list = [...list].sort((a, b) => a.priceValue - b.priceValue);
    } else if (sortBy === 'high') {
      list = [...list].sort((a, b) => b.priceValue - a.priceValue);
    }
    return list;
  }, [products, category, tvOsFilter, search, sortBy]);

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
              AE Smart TVs (32&Prime;&ndash;75&Prime;), PC Cabinets, Speakers, Woofers &amp; Electronics &mdash; Hover or click any image for full details.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onSwitchToService}
              className="px-4 py-2.5 rounded-full border border-white/25 text-xs uppercase tracking-wider text-white hover:bg-white hover:text-[#050505] transition-colors cursor-pointer"
            >
              Laptop &amp; TV Repair Lab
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
        <div className="py-7 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {STORE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    if (cat !== 'AE Smart TVs' && cat !== 'All') setTvOsFilter('All');
                  }}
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
                  placeholder="Search AE TV, Zebronics, cabinet..."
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

          {(category === 'All' || category === 'AE Smart TVs') && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#A7A9AC] mr-1">
                AE TV Platform:
              </span>
              {TV_OS_TYPES.map((os) => (
                <button
                  key={os}
                  type="button"
                  onClick={() => {
                    setTvOsFilter(os);
                    if (os !== 'All') setCategory('AE Smart TVs');
                  }}
                  className={`px-3 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                    tvOsFilter === os
                      ? 'bg-[#E5E4E2] text-[#050505]'
                      : 'bg-[#111111] border border-white/12 text-[#A7A9AC] hover:text-white'
                  }`}
                >
                  {os === 'All' ? 'All TVs (WebOS / Android / Google)' : os}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* E-Commerce Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl bg-[#111111] border border-white/12 p-12 text-center text-sm text-[#A7A9AC]">
            No electronics matched &ldquo;{search}&rdquo;. Try clearing your filter.
          </div>
        ) : (
          <motion.div layout className="flex flex-wrap justify-center gap-5">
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
                  className="group w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.875rem)] xl:w-[calc(25%-0.9375rem)] rounded-2xl bg-[#111111] border border-white/12 hover:border-white/45 p-6 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-full bg-[#171717] border border-white/15 text-[#E5E4E2]">
                        {product.badge}
                      </span>
                      <span className="text-[10px] font-mono text-[#A7A9AC]">{product.sku}</span>
                    </div>

                    {/* Visual Hardware Showcase with Hover Details + Click to Open Product Page */}
                    <button
                      type="button"
                      onClick={() => (onSelectProduct ? onSelectProduct(product) : setSelectedProduct(product))}
                      className="group/img relative w-full h-44 rounded-xl overflow-hidden bg-[#050505] border border-white/10 mb-5 hover:border-white/40 transition-colors cursor-pointer text-left block"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="w-full h-full object-cover opacity-85 group-hover/img:scale-105 group-hover/img:opacity-35 transition-all duration-500"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-transparent to-transparent" />

                      {/* Default bottom bar */}
                      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#E5E4E2] group-hover/img:opacity-0 transition-opacity duration-300">
                        <span>{product.brand}</span>
                        <Icon className="w-3.5 h-3.5 text-white" />
                      </div>

                      {/* Hover Overlay with Item Details */}
                      <div className="absolute inset-0 p-3.5 flex flex-col justify-between opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 bg-[#050505]/75 backdrop-blur-[2px]">
                        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#E5E4E2]">
                          <span>{product.brand} &bull; {product.category}</span>
                          <FaExpandAlt className="w-3 h-3 text-white" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-white line-clamp-1">{product.name}</p>
                          <p className="mt-1 text-[11px] text-[#C0C0C0] line-clamp-2 leading-snug">{product.spec}</p>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-white/15 text-[11px]">
                          <span className="font-bold text-white">{product.price}</span>
                          <span className="text-[#E5E4E2] underline underline-offset-2">Open Product Page</span>
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => (onSelectProduct ? onSelectProduct(product) : setSelectedProduct(product))}
                      className="text-left cursor-pointer"
                    >
                      <h3 className="text-base font-semibold text-white leading-snug hover:text-[#E5E4E2]">
                        {product.name}
                      </h3>
                    </button>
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

      {/* Big Product Image & Details Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-3xl bg-[#0B0B0B] border border-white/20 overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close product modal"
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/70 border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-[#050505] transition-colors cursor-pointer"
              >
                <HiX className="w-4 h-4" />
              </button>

              <div className="md:col-span-7 bg-[#050505] flex items-center justify-center p-4 sm:p-6 border-b md:border-b-0 md:border-r border-white/10">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full max-h-[55vh] object-contain rounded-2xl"
                />
              </div>

              <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#A7A9AC]">
                    <span className="px-2.5 py-1 rounded-full bg-[#171717] border border-white/15 text-white">
                      {selectedProduct.badge}
                    </span>
                    <span>{selectedProduct.sku}</span>
                  </div>

                  <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[#C0C0C0]">
                    {selectedProduct.brand} &bull; {selectedProduct.category}
                  </p>
                  <h2 className="mt-1 font-['Cormorant_Garamond',serif] text-3xl font-semibold text-white leading-tight">
                    {selectedProduct.name}
                  </h2>

                  <p className="mt-4 text-sm text-[#B8B8B8] leading-relaxed">
                    {selectedProduct.spec}
                  </p>

                  <div className="mt-5 p-3.5 rounded-xl bg-[#111111] border border-white/10 space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#A7A9AC]">Warranty</span>
                      <span className="text-white font-medium">{selectedProduct.warranty}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#A7A9AC]">Availability</span>
                      <span className="text-white font-medium">
                        {selectedProduct.inStock === false ? 'Made to Order' : 'In Stock'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs uppercase tracking-wider text-[#A7A9AC]">Price</span>
                    <span className="text-2xl font-bold text-white">{selectedProduct.price}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        onAddToBag(selectedProduct);
                        setSelectedProduct(null);
                        setBagOpen(true);
                      }}
                      className="inline-flex items-center justify-center gap-1.5 py-3 rounded-full border border-white/25 text-xs font-medium text-white hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <FaPlus className="w-2.5 h-2.5" />
                      <span>Add to Bag</span>
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello Oddissey Tech! I would like to enquire about ${selectedProduct.name} (${selectedProduct.sku}) listed at ${selectedProduct.price}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 py-3 rounded-full bg-white text-[#050505] text-xs font-semibold hover:bg-[#E5E4E2] transition-colors"
                    >
                      <FaWhatsapp className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
