import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { HiArrowLeft, HiCheck, HiCheckCircle } from 'react-icons/hi';
import { LAPTOP_BRANDS, REPAIR_SERVICES, TV_BRANDS } from '../data/techData';
import { buildWhatsAppUrl } from './Navbar';

export default function ServicePage({ initialIssue = '', onBackHome, onSwitchToStore }) {
  const [deviceFilter, setDeviceFilter] = useState('All'); // 'All' | 'Laptop' | 'TV'
  const [selectedIssues, setSelectedIssues] = useState(() => (initialIssue ? [initialIssue] : []));

  useEffect(() => {
    if (initialIssue) {
      setSelectedIssues((prev) => (prev.includes(initialIssue) ? prev : [initialIssue]));
    }
  }, [initialIssue]);
  const [selectedBrand, setSelectedBrand] = useState('');
  const [customBrand, setCustomBrand] = useState('');
  const [formData, setFormData] = useState({ name: '', phone: '', model: '', notes: '' });
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef(null);

  const visibleServices = useMemo(() => {
    if (deviceFilter === 'All') return REPAIR_SERVICES;
    return REPAIR_SERVICES.filter((s) => s.deviceType === deviceFilter);
  }, [deviceFilter]);

  // Determine relevant brand list dynamically from selected repair cards
  const activeDeviceTypes = useMemo(() => {
    const types = new Set(
      selectedIssues
        .map((title) => REPAIR_SERVICES.find((s) => s.title === title)?.deviceType)
        .filter(Boolean)
    );
    return Array.from(types);
  }, [selectedIssues]);

  const brandOptions = useMemo(() => {
    if (activeDeviceTypes.length === 1 && activeDeviceTypes[0] === 'TV') {
      return TV_BRANDS;
    }
    if (activeDeviceTypes.length === 1 && activeDeviceTypes[0] === 'Laptop') {
      return LAPTOP_BRANDS;
    }
    const merged = Array.from(
      new Set([
        ...LAPTOP_BRANDS.filter((b) => b !== 'Other'),
        ...TV_BRANDS.filter((b) => b !== 'Other'),
        'Other',
      ])
    );
    return merged;
  }, [activeDeviceTypes]);

  const effectiveBrand =
    selectedBrand === 'Other' ? customBrand.trim() || 'Other (Custom)' : selectedBrand || 'Not specified';

  const handleCardClick = (srv) => {
    setSubmitted(false);
    setSelectedIssues((prev) => {
      const exists = prev.includes(srv.title);
      const next = exists ? prev.filter((t) => t !== srv.title) : [...prev, srv.title];
      return next;
    });

    // Reset brand if it doesn't match newly chosen single deviceType
    const targetBrands = srv.deviceType === 'TV' ? TV_BRANDS : LAPTOP_BRANDS;
    if (selectedBrand && !targetBrands.includes(selectedBrand)) {
      setSelectedBrand('');
    }

    if (window.innerWidth < 1024 && formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const whatsappRepairUrl = buildWhatsAppUrl(
    `Hello Oddissey Tech! Repair Request:\nDevice Type: ${
      activeDeviceTypes.join(' & ') || 'Laptop / TV'
    }\nBrand: ${effectiveBrand}\nModel / Size: ${
      formData.model || 'Not specified'
    }\nServices: ${selectedIssues.join(', ') || 'General Diagnostics'}\nNotes: ${
      formData.notes || 'None'
    }\nName: ${formData.name || 'Customer'}`
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const raw = localStorage.getItem('oddissey_admin_demo_db_v1');
      if (raw) {
        const db = JSON.parse(raw);
        if (db?.tech?.repairs) {
          db.tech.repairs.unshift({
            id: `rep-${Date.now().toString(36)}`,
            name: formData.name,
            phone: formData.phone,
            brand: effectiveBrand,
            device: formData.model || activeDeviceTypes.join(' / ') || 'Device',
            service: selectedIssues.join(', ') || 'General Diagnostics',
            issue: formData.notes || 'Walk-in / Online Ticket',
            status: 'Received',
          });
          localStorage.setItem('oddissey_admin_demo_db_v1', JSON.stringify(db));
        }
      }
    } catch {
      // Ignore storage restrictions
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
              Oddissey <span className="italic font-medium text-[#525252]">Laptop &amp; TV Service Lab</span>
            </h1>
            <p className="mt-2 text-sm text-[#4A4A4A] font-light">
              Complete Laptop &amp; Smart TV diagnostics, board-level repairs, and panel replacements. Click any service card below to fill your repair form.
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

        {/* Service Cards + Dynamic Filling Form */}
        <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <p className="text-xs uppercase tracking-[0.22em] text-[#525252] font-semibold">
                01. Select Laptop or TV Repair Services
              </p>

              <div className="inline-flex rounded-full bg-[#F4F4F5] p-1 border border-black/10">
                {['All', 'Laptop', 'TV'].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setDeviceFilter(tab)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      deviceFilter === tab
                        ? 'bg-[#050505] text-white'
                        : 'text-[#525252] hover:text-[#050505]'
                    }`}
                  >
                    {tab === 'All' ? 'All Repairs' : `${tab} Repairs`}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {visibleServices.map((srv) => {
                const Icon = srv.icon;
                const checked = selectedIssues.includes(srv.title);
                return (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => handleCardClick(srv)}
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
                          className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-semibold ${
                            checked ? 'bg-white text-[#050505]' : 'bg-[#050505]/85 text-white'
                          }`}
                        >
                          {srv.deviceType} Repair
                        </span>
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

          {/* Dynamic Filling Form */}
          <div ref={formRef} className="lg:col-span-5 lg:sticky lg:top-24 rounded-3xl bg-[#F6F6F6] border border-black/15 p-6 sm:p-8">
            <p className="text-xs uppercase tracking-[0.22em] text-[#525252] font-semibold mb-2">
              02. Dynamic Repair Form
            </p>
            <h2 className="font-['Cormorant_Garamond',serif] text-3xl font-semibold text-[#050505]">
              {selectedIssues.length > 0 ? 'Complete Device Details' : 'Select a Card or Fill Below'}
            </h2>

            {submitted ? (
              <div className="py-8 text-center space-y-4">
                <HiCheckCircle className="w-12 h-12 text-[#050505] mx-auto" />
                <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold">
                  Service Ticket Confirmed
                </h3>
                <p className="text-sm text-[#4A4A4A]">
                  Thank you, <span className="font-semibold text-[#050505]">{formData.name}</span>. Our engineer will reach out regarding your{' '}
                  <span className="font-semibold text-[#050505]">{effectiveBrand}</span>.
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
                <div className="p-3.5 rounded-xl bg-white border border-black/10 text-xs space-y-1">
                  <span className="text-[#525252] block uppercase tracking-wider text-[10px]">
                    Selected Repair Services ({selectedIssues.length})
                  </span>
                  {selectedIssues.length === 0 ? (
                    <span className="text-[#737373]">Click any Laptop or TV repair card on the left to add it here.</span>
                  ) : (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {selectedIssues.map((issue) => (
                        <span
                          key={issue}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#050505] text-white text-[11px]"
                        >
                          <span>{issue}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Brand Dropdown (shown & dynamically populated after clicking card or anytime) */}
                <div>
                  <label className="block text-xs font-medium text-[#333333] mb-1">
                    Device Brand *
                  </label>
                  <select
                    required
                    value={selectedBrand}
                    onChange={(e) => setSelectedBrand(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/15 text-sm text-[#050505] focus:outline-none focus:border-black"
                  >
                    <option value="">
                      {activeDeviceTypes.includes('TV') && !activeDeviceTypes.includes('Laptop')
                        ? 'Select TV Brand...'
                        : activeDeviceTypes.includes('Laptop') && !activeDeviceTypes.includes('TV')
                        ? 'Select Laptop Brand...'
                        : 'Select Laptop / TV Brand...'}
                    </option>
                    {brandOptions.map((brand) => (
                      <option key={brand} value={brand}>
                        {brand}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Dynamic Custom Brand field if "Other" is selected */}
                {selectedBrand === 'Other' && (
                  <div>
                    <label className="block text-xs font-medium text-[#333333] mb-1">
                      Specify Brand / Device Details *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your laptop or TV brand name"
                      value={customBrand}
                      onChange={(e) => setCustomBrand(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/15 text-sm text-[#050505] focus:outline-none focus:border-black"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-[#333333] mb-1">
                    {activeDeviceTypes.includes('TV') && !activeDeviceTypes.includes('Laptop')
                      ? 'TV Model & Screen Size (e.g. AE 55" / 43" 4K)'
                      : 'Model Number / Screen Size (Optional)'}
                  </label>
                  <input
                    type="text"
                    placeholder={
                      activeDeviceTypes.includes('TV') && !activeDeviceTypes.includes('Laptop')
                        ? 'e.g. AE 55" 4K Smart TV / Bravia X80'
                        : 'e.g. MacBook Pro 14 / AE 43" TV'
                    }
                    value={formData.model}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/15 text-sm text-[#050505] focus:outline-none focus:border-black"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#333333] mb-1">
                      Full Name *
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
                      Phone / WhatsApp *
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
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#333333] mb-1">
                    Issue Description / Notes
                  </label>
                  <textarea
                    rows="2"
                    placeholder="Describe the problem (no display, backlight dim, battery drain, etc.)..."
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
