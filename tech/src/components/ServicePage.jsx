import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { HiArrowLeft, HiCheck, HiCheckCircle } from 'react-icons/hi';
import { LAPTOP_BRANDS, REPAIR_SERVICES } from '../data/techData';
import { buildWhatsAppUrl } from './Navbar';

export default function ServicePage({ onBackHome, onSwitchToStore }) {
  const [selectedBrand, setSelectedBrand] = useState(LAPTOP_BRANDS[0]);
  const [selectedIssues, setSelectedIssues] = useState(['Screen & Display Replacement']);
  const [formData, setFormData] = useState({ name: '', phone: '', model: '', notes: '' });
  const [submitted, setSubmitted] = useState(false);

  const toggleIssue = (title) => {
    setSelectedIssues((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );
  };

  const whatsappRepairUrl = buildWhatsAppUrl(
    `Hello Oddissey Tech! Laptop Repair Request:\nBrand: ${selectedBrand}\nModel: ${
      formData.model || 'Not specified'
    }\nIssues: ${selectedIssues.join(', ') || 'General Diagnostics'}\nNotes: ${
      formData.notes || 'None'
    }\nName: ${formData.name || 'Customer'}`
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      await fetch(`${apiBase}/api/tech/repairs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          brand: selectedBrand,
          device: formData.model || selectedBrand,
          service: selectedIssues.join(', ') || 'Diagnostics',
          issue: formData.notes || 'Requested via Service Page',
        }),
      });
    } catch {
      // Fallback gracefully when backend is offline
    }
    setSubmitted(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      className="min-h-screen bg-white text-[#050505] pt-24 pb-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Breadcrumb & Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-black/12">
          <div>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#525252] hover:text-[#050505] transition-colors mb-3 cursor-pointer"
            >
              <HiArrowLeft className="w-4 h-4" />
              <span>Back to Split Home</span>
            </button>
            <h1 className="font-['Cormorant_Garamond',serif] text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#050505]">
              Oddissey <span className="italic font-medium text-[#525252]">Laptop Service Lab</span>
            </h1>
            <p className="mt-2 text-sm text-[#4A4A4A] font-light">
              Precision diagnostics, chip-level motherboard repair, and same-day component replacement.
            </p>
          </div>

          <button
            type="button"
            onClick={onSwitchToStore}
            className="px-5 py-2.5 rounded-full bg-[#050505] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#222222] transition-colors cursor-pointer"
          >
            Shop Electronics Store
          </button>
        </div>

        {/* Step 1: Select Laptop Brand */}
        <div className="py-8 border-b border-black/10">
          <p className="text-xs uppercase tracking-[0.22em] text-[#525252] font-semibold mb-4">
            01. Select Your Laptop Brand
          </p>
          <div className="flex flex-wrap gap-2.5">
            {LAPTOP_BRANDS.map((brand) => {
              const active = brand === selectedBrand;
              return (
                <button
                  key={brand}
                  type="button"
                  onClick={() => setSelectedBrand(brand)}
                  className={`px-4 py-2.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#050505] text-white'
                      : 'bg-[#F4F4F5] border border-black/12 text-[#333333] hover:border-black'
                  }`}
                >
                  {brand}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Select Repair Services + Booking Form */}
        <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.22em] text-[#525252] font-semibold mb-4">
              02. Choose Repair Services Needed
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {REPAIR_SERVICES.map((srv) => {
                const Icon = srv.icon;
                const checked = selectedIssues.includes(srv.title);
                return (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => toggleIssue(srv.title)}
                    className={`group text-left rounded-2xl p-5 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                      checked
                        ? 'bg-[#050505] text-white border-[#050505] shadow-lg'
                        : 'bg-[#F6F6F6] text-[#050505] border-black/12 hover:border-black'
                    }`}
                  >
                    <div>
                      <div className="relative h-28 rounded-xl overflow-hidden mb-3.5 bg-black/5">
                        <img
                          src={srv.image}
                          alt={srv.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span
                          className={`absolute top-2.5 right-2.5 w-6 h-6 rounded-full flex items-center justify-center border ${
                            checked
                              ? 'bg-white text-[#050505] border-white'
                              : 'bg-white/90 border-black/25'
                          }`}
                        >
                          {checked && <HiCheck className="w-3.5 h-3.5" />}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <Icon className="w-4 h-4 shrink-0" />
                        <h3 className="text-base font-semibold">{srv.title}</h3>
                      </div>
                      <p
                        className={`mt-1.5 text-xs leading-relaxed ${
                          checked ? 'text-[#B8B8B8]' : 'text-[#4A4A4A]'
                        }`}
                      >
                        {srv.description}
                      </p>
                    </div>
                    <div
                      className={`mt-4 pt-3 border-t flex items-center justify-between text-[11px] font-medium ${
                        checked ? 'border-white/15 text-[#E5E4E2]' : 'border-black/10 text-[#333333]'
                      }`}
                    >
                      <span>{srv.turnaround}</span>
                      <span>{srv.startingPrice}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Repair Booking Card */}
          <div className="lg:col-span-5 rounded-3xl bg-[#F6F6F6] border border-black/15 p-6 sm:p-8">
            <p className="text-xs uppercase tracking-[0.22em] text-[#525252] font-semibold mb-2">
              03. Confirm Repair Ticket
            </p>
            <h2 className="font-['Cormorant_Garamond',serif] text-3xl font-semibold text-[#050505]">
              Book Your Bench Slot
            </h2>

            {submitted ? (
              <div className="py-8 text-center space-y-4">
                <HiCheckCircle className="w-12 h-12 text-[#050505] mx-auto" />
                <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold">
                  Service Ticket Confirmed
                </h3>
                <p className="text-sm text-[#4A4A4A]">
                  Thank you, <span className="font-semibold text-[#050505]">{formData.name}</span>. Our engineer will reach out regarding your{' '}
                  <span className="font-semibold text-[#050505]">{selectedBrand}</span>.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={whatsappRepairUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#050505] text-white text-xs font-semibold"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                    <span>Send on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 rounded-full border border-black/25 text-xs font-medium cursor-pointer"
                  >
                    Edit Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="p-3 rounded-xl bg-white border border-black/10 text-xs">
                  <span className="text-[#525252] block">Selected Brand &amp; Issues:</span>
                  <span className="font-semibold text-[#050505]">
                    {selectedBrand} &bull; {selectedIssues.length} service(s)
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#333333] mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Sneha Reddy"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/15 text-sm text-[#050505] focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#333333] mb-1">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/15 text-sm text-[#050505] focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#333333] mb-1">
                    Exact Model (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. MacBook Pro 14 M3 / XPS 13"
                    value={formData.model}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/15 text-sm text-[#050505] focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#333333] mb-1">
                    Additional Notes
                  </label>
                  <textarea
                    rows="2"
                    placeholder="Any symptoms, urgency, or pickup preference..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/15 text-sm text-[#050505] focus:outline-none focus:border-black"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    type="submit"
                    className="flex-1 py-3 rounded-full bg-[#050505] text-white text-sm font-semibold hover:bg-[#222222] transition-colors cursor-pointer"
                  >
                    Book Repair Slot
                  </button>
                  <a
                    href={whatsappRepairUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-black/25 bg-white text-[#050505] text-sm font-medium hover:border-black transition-colors"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
