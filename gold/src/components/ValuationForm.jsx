import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HiArrowRight, HiCheckCircle } from 'react-icons/hi';

const SERVICE_OPTIONS = [
  'Sell Old Gold',
  'Release Pledged Gold',
  'Gold Coins & Bars',
  'Gold Exchange',
];

const CITIES = ['Mumbai', 'Delhi NCR', 'Bengaluru', 'Hyderabad', 'Chennai', 'Pune'];

export default function ValuationForm({ preselectedService = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    weight: '',
    city: 'Mumbai',
    service: preselectedService || SERVICE_OPTIONS[0],
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService && SERVICE_OPTIONS.includes(preselectedService)) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!/^[0-9+\-\s()]{8,15}$/.test(formData.phone.trim())) {
      nextErrors.phone = 'Enter a valid phone number.';
    }
    if (!formData.weight || Number(formData.weight) <= 0) {
      nextErrors.weight = 'Enter approximate weight in grams.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    try {
      const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      await fetch(`${apiBase}/api/gold/valuations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
    } catch {
      // Fallback gracefully when backend is offline
    }
    setSubmitted(true);
  };

  return (
    <section id="valuation" className="relative py-16 sm:py-20 bg-[#050505]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl bg-[#111111] border border-[#D4AF37]/28 p-7 sm:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
        >
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-xs uppercase tracking-[0.28em] text-[#D4AF37] font-medium">
              Free Gold Valuation
            </span>
            <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl font-semibold text-white mt-2">
              Get a Free Valuation Estimate
            </h2>
            <p className="text-sm text-[#B8B8B8] mt-2 font-light">
              Share your details below and our bullion specialist will reach out with a transparent estimate.
            </p>
          </div>

          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/45 flex items-center justify-center text-[#E5C46B]">
                <HiCheckCircle className="w-8 h-8" />
              </div>
              <h3 className="font-['Cormorant_Garamond',serif] text-3xl font-semibold text-white">
                Valuation Request Received
              </h3>
              <p className="text-sm text-[#B8B8B8] max-w-md mx-auto leading-relaxed">
                Thank you, <span className="text-[#E5C46B] font-medium">{formData.name}</span>. Our{' '}
                <span className="text-white">{formData.city}</span> branch desk will contact you shortly regarding{' '}
                <span className="text-white">{formData.service}</span> ({formData.weight}g).
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-2 px-6 py-2.5 rounded-full border border-[#D4AF37]/45 text-[#E5C46B] text-xs uppercase tracking-widest hover:bg-[#D4AF37]/10 transition-colors cursor-pointer"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="val-name" className="block text-xs uppercase tracking-wider text-[#A7A9AC] mb-1.5">
                    Customer Name
                  </label>
                  <input
                    id="val-name"
                    type="text"
                    placeholder="Your Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0B0B0B] border border-[#C0C0C0]/20 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#D4AF37]"
                  />
                  {errors.name && <p className="text-xs text-[#F2C75C] mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="val-phone" className="block text-xs uppercase tracking-wider text-[#A7A9AC] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="val-phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0B0B0B] border border-[#C0C0C0]/20 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#D4AF37]"
                  />
                  {errors.phone && <p className="text-xs text-[#F2C75C] mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="val-weight" className="block text-xs uppercase tracking-wider text-[#A7A9AC] mb-1.5">
                    Approx. Gold Weight (g)
                  </label>
                  <input
                    id="val-weight"
                    type="number"
                    min="1"
                    step="0.1"
                    placeholder="e.g. 25"
                    value={formData.weight}
                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0B0B0B] border border-[#C0C0C0]/20 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#D4AF37]"
                  />
                  {errors.weight && <p className="text-xs text-[#F2C75C] mt-1">{errors.weight}</p>}
                </div>

                <div>
                  <label htmlFor="val-city" className="block text-xs uppercase tracking-wider text-[#A7A9AC] mb-1.5">
                    City
                  </label>
                  <select
                    id="val-city"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0B0B0B] border border-[#C0C0C0]/20 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  >
                    {CITIES.map((city) => (
                      <option key={city} value={city} className="bg-[#111111]">
                        {city}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="val-service" className="block text-xs uppercase tracking-wider text-[#A7A9AC] mb-1.5">
                    Service Required
                  </label>
                  <select
                    id="val-service"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0B0B0B] border border-[#C0C0C0]/20 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#111111]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C46B] text-[#050505] text-sm font-semibold tracking-wide shadow-[0_6px_26px_rgba(212,175,55,0.28)] hover:shadow-[0_10px_34px_rgba(229,196,107,0.45)] transition-all duration-300 cursor-pointer"
              >
                <span>Request Free Valuation</span>
                <HiArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
