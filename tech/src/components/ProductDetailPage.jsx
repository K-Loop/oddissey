import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaMinus, FaPlus, FaShieldAlt, FaShoppingBag, FaWhatsapp } from 'react-icons/fa';
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi';
import { STORE_PRODUCTS } from '../data/techData';
import { buildWhatsAppUrl } from './Navbar';

export default function ProductDetailPage({
  product,
  onBackToStore,
  onAddToBag,
  onSelectProduct,
  onSwitchToService,
}) {
  const [qty, setQty] = useState(1);
  const [addedToast, setAddedToast] = useState(false);

  const relatedProducts = useMemo(() => {
    return STORE_PRODUCTS.filter(
      (p) => p.category === product.category && p.id !== product.id
    ).slice(0, 4);
  }, [product]);

  const handleAdd = () => {
    for (let i = 0; i < qty; i += 1) {
      onAddToBag(product);
    }
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2200);
  };

  const whatsappUrl = buildWhatsAppUrl(
    `Hello Oddissey Tech! I would like to enquire / order:\nProduct: ${product.name}\nSKU: ${product.sku}\nQuantity: ${qty}\nPrice: ${product.price} each`
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-[#050505] text-white pt-24 pb-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/12">
          <button
            type="button"
            onClick={onBackToStore}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#A7A9AC] hover:text-white transition-colors cursor-pointer"
          >
            <HiArrowLeft className="w-4 h-4" />
            <span>Back to Electronics Store</span>
          </button>

          <button
            type="button"
            onClick={onSwitchToService}
            className="px-4 py-2 rounded-full border border-white/20 text-xs uppercase tracking-wider text-white hover:bg-white hover:text-[#050505] transition-colors cursor-pointer"
          >
            Laptop &amp; TV Repair Lab
          </button>
        </div>

        {/* Main Product Showcase */}
        <div className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Large Crisp Image */}
          <div className="lg:col-span-7 rounded-3xl bg-[#0B0B0B] border border-white/12 p-5 sm:p-8 flex items-center justify-center overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full max-h-[500px] object-contain rounded-2xl"
            />
          </div>

          {/* Right: Complete Specifications & Actions */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 text-[11px] uppercase tracking-[0.2em] text-[#A7A9AC]">
                <span className="px-3 py-1 rounded-full bg-[#171717] border border-white/15 text-white">
                  {product.badge || product.category}
                </span>
                <span className="font-mono">{product.sku}</span>
              </div>

              <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[#C0C0C0]">
                {product.brand} &bull; {product.category}
              </p>

              <h1 className="mt-1 font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight">
                {product.name}
              </h1>

              <div className="mt-4 flex items-baseline gap-4">
                <span className="text-3xl font-bold text-white">{product.price}</span>
                <span className="text-xs uppercase tracking-wider text-emerald-400">
                  {product.inStock === false ? 'Made to Order' : '● In Stock — Ready to Dispatch'}
                </span>
              </div>
            </div>

            <div className="rounded-2xl bg-[#111111] border border-white/12 p-5 space-y-3">
              <p className="text-xs uppercase tracking-[0.2em] text-[#A7A9AC] font-semibold">
                Key Specifications
              </p>
              <p className="text-sm text-[#E5E4E2] leading-relaxed">{product.spec}</p>
              <div className="pt-3 border-t border-white/10 flex items-center gap-2.5 text-xs text-[#C0C0C0]">
                <FaShieldAlt className="w-4 h-4 text-white shrink-0" />
                <span>{product.warranty || '1-Year Official Brand Warranty'}</span>
              </div>
            </div>

            {/* Quantity + Actions */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-xs uppercase tracking-wider text-[#A7A9AC]">Quantity</span>
                <div className="inline-flex items-center rounded-full bg-[#111111] border border-white/15 p-1">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white hover:bg-white/10 cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <FaMinus className="w-2.5 h-2.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white hover:bg-white/10 cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <FaPlus className="w-2.5 h-2.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full border border-white/25 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  {addedToast ? (
                    <>
                      <FaCheckCircle className="w-4 h-4 text-emerald-400" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <FaShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Inquiry Bag</span>
                    </>
                  )}
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-white text-[#050505] text-xs font-semibold uppercase tracking-wider hover:bg-[#E5E4E2] transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="pt-12 border-t border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl font-semibold text-white">
                More in {product.category}
              </h2>
              <button
                type="button"
                onClick={onBackToStore}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#C0C0C0] hover:text-white cursor-pointer"
              >
                <span>View All</span>
                <HiArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedProducts.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => {
                    setQty(1);
                    onSelectProduct(rel);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="group text-left rounded-2xl bg-[#111111] border border-white/12 hover:border-white/40 p-4 transition-all cursor-pointer"
                >
                  <div className="h-36 rounded-xl overflow-hidden bg-[#050505] mb-3">
                    <img
                      src={rel.image}
                      alt={rel.name}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <span className="text-[10px] uppercase tracking-wider text-[#A7A9AC]">
                    {rel.badge}
                  </span>
                  <p className="text-sm font-semibold text-white mt-0.5 line-clamp-1">{rel.name}</p>
                  <p className="text-sm font-bold text-[#E5E4E2] mt-1">{rel.price}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
