import React, { useCallback, useEffect, useState } from 'react';
import { FaPlus, FaSave, FaSearch, FaTrash, FaWhatsapp } from 'react-icons/fa';
import { apiRequest } from '../api/client';

const CITIES = ['All', 'Mumbai', 'Delhi NCR', 'Bengaluru', 'Hyderabad', 'Chennai', 'Pune'];
const SERVICES = ['All', 'Sell Old Gold', 'Release Pledged Gold', 'Gold Coins & Bars', 'Gold Exchange'];
const STATUSES = ['All', 'New', 'Contacted', 'Completed'];

export default function GoldAdminTab({ token, onToast }) {
  const [rates, setRates] = useState({ rate24k: 7420, rate22k: 6800, rate18k: 5565, lastUpdated: '', disclaimer: '' });
  const [valuations, setValuations] = useState([]);
  const [branches, setBranches] = useState([]);
  const [filters, setFilters] = useState({ q: '', city: 'All', service: 'All', status: 'All' });
  const [newBranch, setNewBranch] = useState({ city: 'Chennai', name: '', address: '', phone: '' });

  const loadData = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (filters.city !== 'All') params.set('city', filters.city);
      if (filters.service !== 'All') params.set('service', filters.service);
      if (filters.status !== 'All') params.set('status', filters.status);
      if (filters.q.trim()) params.set('q', filters.q.trim());

      const [rData, vList, bList] = await Promise.all([
        apiRequest('/api/gold/rates'),
        apiRequest(`/api/gold/valuations?${params.toString()}`),
        apiRequest('/api/gold/branches'),
      ]);
      setRates(rData);
      setValuations(vList);
      setBranches(bList);
    } catch (err) {
      onToast(err.message, true);
    }
  }, [filters, onToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const saveRates = async (e) => {
    e.preventDefault();
    try {
      const updated = await apiRequest('/api/gold/rates', {
        method: 'PUT',
        body: rates,
        token,
      });
      setRates(updated);
      onToast('Live Gold Rates updated for Oddissey Gold');
    } catch (err) {
      onToast(err.message, true);
    }
  };

  const updateValuationStatus = async (id, status) => {
    try {
      await apiRequest(`/api/gold/valuations/${id}`, {
        method: 'PATCH',
        body: { status },
        token,
      });
      onToast(`Valuation marked ${status}`);
      loadData();
    } catch (err) {
      onToast(err.message, true);
    }
  };

  const deleteValuation = async (id) => {
    try {
      await apiRequest(`/api/gold/valuations/${id}`, { method: 'DELETE', token });
      onToast('Valuation deleted');
      loadData();
    } catch (err) {
      onToast(err.message, true);
    }
  };

  const addBranch = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/api/gold/branches', {
        method: 'POST',
        body: newBranch,
        token,
      });
      setNewBranch({ city: 'Chennai', name: '', address: '', phone: '' });
      onToast('Branch added');
      loadData();
    } catch (err) {
      onToast(err.message, true);
    }
  };

  const deleteBranch = async (id) => {
    try {
      await apiRequest(`/api/gold/branches/${id}`, { method: 'DELETE', token });
      onToast('Branch removed');
      loadData();
    } catch (err) {
      onToast(err.message, true);
    }
  };

  return (
    <div className="space-y-8">
      {/* Live Gold Rates Control */}
      <form onSubmit={saveRates} className="rounded-2xl bg-[#111111] border border-[#D4AF37]/25 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10 mb-5">
          <div>
            <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl font-semibold text-white">
              Live Gold Rate Controls (₹ / gm)
            </h2>
            <p className="text-xs text-[#A7A9AC]">
              Changes here sync directly to the Oddissey Gold Hero &amp; Calculator.
            </p>
          </div>
          <button
            type="submit"
            className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C46B] text-[#050505] text-xs font-semibold cursor-pointer"
          >
            <FaSave className="w-3.5 h-3.5" />
            <span>Publish Rates</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
          <div>
            <label className="block text-[#A7A9AC] mb-1">24K Gold (₹/gm)</label>
            <input
              type="number"
              value={rates.rate24k}
              onChange={(e) => setRates({ ...rates, rate24k: Number(e.target.value) })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080808] border border-[#D4AF37]/30 text-white font-semibold"
            />
          </div>
          <div>
            <label className="block text-[#A7A9AC] mb-1">22K Gold (₹/gm)</label>
            <input
              type="number"
              value={rates.rate22k}
              onChange={(e) => setRates({ ...rates, rate22k: Number(e.target.value) })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080808] border border-[#D4AF37]/30 text-white font-semibold"
            />
          </div>
          <div>
            <label className="block text-[#A7A9AC] mb-1">18K Gold (₹/gm)</label>
            <input
              type="number"
              value={rates.rate18k}
              onChange={(e) => setRates({ ...rates, rate18k: Number(e.target.value) })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080808] border border-[#D4AF37]/30 text-white font-semibold"
            />
          </div>
          <div>
            <label className="block text-[#A7A9AC] mb-1">Last Updated Label</label>
            <input
              type="text"
              value={rates.lastUpdated || ''}
              onChange={(e) => setRates({ ...rates, lastUpdated: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080808] border border-white/15 text-white"
            />
          </div>
        </div>
      </form>

      {/* Valuation Enquiries Table */}
      <div className="rounded-2xl bg-[#111111] border border-[#D4AF37]/20 p-6">
        <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-white">
          Gold Valuation Enquiries
        </h3>
        <p className="text-xs text-[#A7A9AC] mb-5">
          Filter by city, service, status, or customer name.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
          <div className="relative">
            <FaSearch className="w-3.5 h-3.5 text-[#A7A9AC] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search customer or phone..."
              value={filters.q}
              onChange={(e) => setFilters({ ...filters, q: e.target.value })}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#080808] border border-white/12 text-xs text-white"
            />
          </div>
          <select
            value={filters.city}
            onChange={(e) => setFilters({ ...filters, city: e.target.value })}
            className="px-3 py-2 rounded-xl bg-[#080808] border border-white/12 text-xs text-white"
          >
            {CITIES.map((c) => <option key={c} value={c}>City: {c}</option>)}
          </select>
          <select
            value={filters.service}
            onChange={(e) => setFilters({ ...filters, service: e.target.value })}
            className="px-3 py-2 rounded-xl bg-[#080808] border border-white/12 text-xs text-white"
          >
            {SERVICES.map((s) => <option key={s} value={s}>Service: {s}</option>)}
          </select>
          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            className="px-3 py-2 rounded-xl bg-[#080808] border border-white/12 text-xs text-white"
          >
            {STATUSES.map((s) => <option key={s} value={s}>Status: {s}</option>)}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-[#A7A9AC] uppercase tracking-wider">
                <th className="py-3 pr-4">Customer</th>
                <th className="py-3 pr-4">Service &amp; Weight</th>
                <th className="py-3 pr-4">City</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {valuations.map((v) => (
                <tr key={v.id} className="hover:bg-white/[0.02]">
                  <td className="py-3.5 pr-4">
                    <p className="font-semibold text-white">{v.name}</p>
                    <p className="text-[#A7A9AC]">{v.phone}</p>
                  </td>
                  <td className="py-3.5 pr-4">
                    <p className="text-[#E5C46B]">{v.service}</p>
                    <p className="text-[#A7A9AC]">{v.weight}g approx.</p>
                  </td>
                  <td className="py-3.5 pr-4 text-[#E5E4E2]">{v.city}</td>
                  <td className="py-3.5 pr-4">
                    <select
                      value={v.status}
                      onChange={(e) => updateValuationStatus(v.id, e.target.value)}
                      className="px-2.5 py-1 rounded-lg bg-[#171717] border border-[#D4AF37]/30 text-xs text-white"
                    >
                      {STATUSES.filter((s) => s !== 'All').map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3.5 text-right space-x-2 whitespace-nowrap">
                    <a
                      href={`https://wa.me/${v.phone.replace(/\D/g, '')}?text=${encodeURIComponent(
                        `Hello ${v.name}, regarding your Oddissey Gold ${v.service} (${v.weight}g) enquiry in ${v.city}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#171717] border border-white/15 text-[#E5C46B] hover:bg-[#D4AF37] hover:text-[#050505]"
                    >
                      <FaWhatsapp className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => deleteValuation(v.id)}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#171717] border border-white/15 text-[#A7A9AC] hover:text-red-400 cursor-pointer"
                    >
                      <FaTrash className="w-3 h-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Branches Manager */}
      <div className="rounded-2xl bg-[#111111] border border-[#D4AF37]/20 p-6">
        <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-white mb-4">
          Branch Locations ({branches.length})
        </h3>
        <form onSubmit={addBranch} className="grid grid-cols-1 sm:grid-cols-5 gap-3 mb-5">
          <input
            type="text"
            required
            placeholder="City"
            value={newBranch.city}
            onChange={(e) => setNewBranch({ ...newBranch, city: e.target.value })}
            className="px-3 py-2 rounded-lg bg-[#080808] border border-white/12 text-xs text-white"
          />
          <input
            type="text"
            required
            placeholder="Branch Name"
            value={newBranch.name}
            onChange={(e) => setNewBranch({ ...newBranch, name: e.target.value })}
            className="px-3 py-2 rounded-lg bg-[#080808] border border-white/12 text-xs text-white"
          />
          <input
            type="text"
            required
            placeholder="Address"
            value={newBranch.address}
            onChange={(e) => setNewBranch({ ...newBranch, address: e.target.value })}
            className="px-3 py-2 rounded-lg bg-[#080808] border border-white/12 text-xs text-white"
          />
          <input
            type="tel"
            required
            placeholder="Phone"
            value={newBranch.phone}
            onChange={(e) => setNewBranch({ ...newBranch, phone: e.target.value })}
            className="px-3 py-2 rounded-lg bg-[#080808] border border-white/12 text-xs text-white"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-white text-[#050505] text-xs font-semibold cursor-pointer"
          >
            <FaPlus className="w-3 h-3" />
            <span>Add Branch</span>
          </button>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {branches.map((b) => (
            <div key={b.id} className="rounded-xl bg-[#080808] border border-white/10 p-4 flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#E5C46B]">{b.city}</span>
                <p className="font-semibold text-white mt-0.5">{b.name}</p>
                <p className="text-[#A7A9AC] mt-1">{b.address}</p>
                <p className="text-[#E5E4E2] mt-1">{b.phone}</p>
              </div>
              <button
                type="button"
                onClick={() => deleteBranch(b.id)}
                className="text-[#A7A9AC] hover:text-red-400 cursor-pointer"
                title="Remove branch"
              >
                <FaTrash className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
