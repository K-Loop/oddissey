import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaCoins, FaCut, FaDatabase, FaLock, FaMicrochip, FaSignOutAlt, FaSync } from 'react-icons/fa';
import { apiRequest } from './api/client';
import { formatStorageSize, MAX_STORAGE_BYTES } from './utils/imageUpload';
import oddisseyLogo from './assets/oddissey-logo.png';
import SalonAdminTab from './components/SalonAdminTab';
import GoldAdminTab from './components/GoldAdminTab';
import TechAdminTab from './components/TechAdminTab';

const TOKEN_KEY = 'oddissey_admin_token';

const TABS = [
  { id: 'salon', label: 'Oddissey Salon', icon: FaCut, siteUrl: '/salon/' },
  { id: 'gold', label: 'Oddissey Gold', icon: FaCoins, siteUrl: '/gold/' },
  { id: 'tech', label: 'Oddissey Tech', icon: FaMicrochip, siteUrl: '/tech/' },
];

export default function App() {
  const [token, setToken] = useState(() => sessionStorage.getItem(TOKEN_KEY) || '');
  const [passcode, setPasscode] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('salon');
  const [health, setHealth] = useState({ ok: false, counts: {} });
  const [storage, setStorage] = useState({ usedBytes: 0, limitBytes: MAX_STORAGE_BYTES, usedPercent: 0 });
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, isError = false) => {
    setToast({ message, isError });
    setTimeout(() => setToast(null), 3200);
  }, []);

  const refreshStorage = useCallback(async () => {
    const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    try {
      const res = await fetch(`${apiBase}/api/storage`);
      if (res.ok) {
        const data = await res.json();
        setStorage(data);
        return;
      }
    } catch {
      // Fallback to local storage stats
    }
    try {
      const localStats = await apiRequest('/api/storage');
      setStorage(localStats);
    } catch {
      // Ignore
    }
  }, []);

  const checkHealth = useCallback(async () => {
    try {
      const data = await apiRequest('/api/health');
      setHealth(data);
    } catch {
      setHealth({ ok: false, counts: {} });
    }
    refreshStorage();
  }, [refreshStorage]);

  useEffect(() => {
    checkHealth();
    window.addEventListener('oddissey-storage-updated', refreshStorage);
    return () => window.removeEventListener('oddissey-storage-updated', refreshStorage);
  }, [checkHealth, refreshStorage, activeTab]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const data = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: { passcode },
      });
      sessionStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      checkHealth();
    } catch (err) {
      setLoginError(err.message || 'Could not reach backend API');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken('');
    setPasscode('');
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center p-5">
        <div className="w-full max-w-md rounded-3xl bg-[#111111] border border-[#D4AF37]/30 p-8 shadow-[0_24px_70px_rgba(0,0,0,0.85)] text-center">
          <div className="w-16 h-16 mx-auto rounded-full overflow-hidden mb-4 border border-[#D4AF37]/30">
            <img
              src={oddisseyLogo}
              alt="ODDISSEY Logo"
              className="w-full h-full object-contain scale-[2.5] mix-blend-lighten"
            />
          </div>
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#D4AF37]">
            Unified Command Center
          </span>
          <h1 className="font-['Cormorant_Garamond',serif] text-3xl font-semibold text-white mt-1">
            ODDISSEY Admin
          </h1>
          <p className="text-xs text-[#A7A9AC] mt-2">
            Manage Salon, Gold Exchange, and Tech Store from one dashboard.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4 text-left">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#A7A9AC] mb-1.5">
                Admin Passcode
              </label>
              <div className="relative">
                <FaLock className="w-3.5 h-3.5 text-[#D4AF37] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  placeholder="Enter passcode (demo: oddissey2026)"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#050505] border border-white/15 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
              {loginError && <p className="text-xs text-red-400 mt-1.5">{loginError}</p>}
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F5D477] text-[#050505] text-sm font-semibold tracking-wide cursor-pointer"
            >
              Sign In to Admin
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-white/10 text-[11px] text-[#A7A9AC] flex items-center justify-between">
            <span>Demo Mode (Frontend)</span>
            <span className="text-emerald-400">● Ready</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white pb-16">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-[#080808]/95 backdrop-blur-md border-b border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-[#D4AF37]/30">
              <img
                src={oddisseyLogo}
                alt="ODDISSEY Logo"
                className="w-full h-full object-contain scale-[2.5] mix-blend-lighten"
              />
            </div>
            <div>
              <span className="font-['Cormorant_Garamond',serif] text-xl font-semibold tracking-[0.18em] text-[#F5D477]">
                ODDISSEY ADMIN
              </span>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#A7A9AC]">
                3-Website Unified Backend Console
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full text-[11px] border bg-emerald-500/10 border-emerald-500/30 text-emerald-300">
              ● Frontend Demo Mode
            </span>
            <button
              type="button"
              onClick={checkHealth}
              className="p-2 rounded-full border border-white/15 text-[#A7A9AC] hover:text-white cursor-pointer"
              title="Refresh API status"
            >
              <FaSync className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/15 text-xs text-[#A7A9AC] hover:text-white cursor-pointer"
            >
              <FaSignOutAlt className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 sm:px-8 pt-8">
        {/* KPI Overview */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <div className="rounded-2xl bg-[#111111] border border-white/10 p-4">
            <span className="text-[11px] uppercase tracking-wider text-[#A7A9AC]">Salon Bookings</span>
            <p className="font-['Cormorant_Garamond',serif] text-3xl font-bold text-[#F5D477] mt-1">
              {health.counts?.salonBookings ?? '—'}
            </p>
          </div>
          <div className="rounded-2xl bg-[#111111] border border-white/10 p-4">
            <span className="text-[11px] uppercase tracking-wider text-[#A7A9AC]">Gold Valuations</span>
            <p className="font-['Cormorant_Garamond',serif] text-3xl font-bold text-[#E5C46B] mt-1">
              {health.counts?.goldValuations ?? '—'}
            </p>
          </div>
          <div className="rounded-2xl bg-[#111111] border border-white/10 p-4">
            <span className="text-[11px] uppercase tracking-wider text-[#A7A9AC]">Gold Branches</span>
            <p className="font-['Cormorant_Garamond',serif] text-3xl font-bold text-white mt-1">
              {health.counts?.goldBranches ?? '—'}
            </p>
          </div>
          <div className="rounded-2xl bg-[#111111] border border-white/10 p-4">
            <span className="text-[11px] uppercase tracking-wider text-[#A7A9AC]">Tech Products</span>
            <p className="font-['Cormorant_Garamond',serif] text-3xl font-bold text-white mt-1">
              {health.counts?.techProducts ?? '—'}
            </p>
          </div>
          <div className="rounded-2xl bg-[#111111] border border-white/10 p-4 col-span-2 lg:col-span-1">
            <span className="text-[11px] uppercase tracking-wider text-[#A7A9AC]">Repair Tickets</span>
            <p className="font-['Cormorant_Garamond',serif] text-3xl font-bold text-white mt-1">
              {health.counts?.techRepairs ?? '—'}
            </p>
          </div>
        </div>

        {/* 3 GB Storage Quota Progress Bar */}
        <div className="mb-8 rounded-2xl bg-[#111111] border border-white/12 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <div className="flex items-center gap-2">
              <FaDatabase className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="text-xs uppercase tracking-[0.2em] text-white font-semibold">
                Backend Media &amp; Data Storage (Auto WebP Compression)
              </span>
            </div>
            <span className="text-xs text-[#E5E4E2] font-mono">
              {formatStorageSize(storage.usedBytes)} / 3.00 GB ({Math.max(0.01, storage.usedPercent || 0).toFixed(2)}%)
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-[#050505] border border-white/10 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                storage.usedPercent >= 90
                  ? 'bg-red-500'
                  : storage.usedPercent >= 75
                  ? 'bg-amber-400'
                  : 'bg-gradient-to-r from-[#D4AF37] to-[#F5D477]'
              }`}
              style={{ width: `${Math.min(100, Math.max(1.5, storage.usedPercent || 0))}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-[#A7A9AC]">
            Uploaded photos are automatically converted to crisp WebP and compressed without pixelation within the 3 GB ceiling.
          </p>
        </div>

        {/* 3 Website Category Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="inline-flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-[#111111] border border-white/12">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#F5D477] text-[#050505]'
                      : 'text-[#A7A9AC] hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <a
            href={TABS.find((t) => t.id === activeTab)?.siteUrl || '/'}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs uppercase tracking-wider text-[#E5C46B] hover:underline"
          >
            Open Live {TABS.find((t) => t.id === activeTab)?.label} &rarr;
          </a>
        </div>

        {/* Active Category Content */}
        {activeTab === 'salon' && <SalonAdminTab token={token} onToast={showToast} />}
        {activeTab === 'gold' && <GoldAdminTab token={token} onToast={showToast} />}
        {activeTab === 'tech' && <TechAdminTab token={token} onToast={showToast} />}

        {/* SEO, AEO & GEO Ecosystem Status */}
        <div className="mt-10 rounded-2xl bg-[#111111] border border-white/12 p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
            <div>
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#D4AF37]">
                Technical SEO &bull; AEO &bull; GEO Entity Network
              </span>
              <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-white mt-0.5">
                Sitemap, Robots &amp; Schema.org Status
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-full bg-[#080808] border border-white/15 text-[#E5E4E2] hover:border-[#D4AF37]"
              >
                Master Sitemap XML &rarr;
              </a>
              <a
                href="/robots.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-full bg-[#080808] border border-white/15 text-[#E5E4E2] hover:border-[#D4AF37]"
              >
                robots.txt &rarr;
              </a>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="rounded-xl bg-[#080808] border border-white/10 p-3.5">
              <p className="text-[#F5D477] font-semibold">Parent Hub (/)</p>
              <p className="text-[#A7A9AC] mt-1">Organization + WebSite Schema &bull; Branch Directory</p>
            </div>
            <div className="rounded-xl bg-[#080808] border border-white/10 p-3.5">
              <p className="text-[#F5D477] font-semibold">Salon (/salon/)</p>
              <p className="text-[#A7A9AC] mt-1">HairSalon Schema &bull; Men&apos;s-Only &bull; sitemap-salon.xml</p>
            </div>
            <div className="rounded-xl bg-[#080808] border border-white/10 p-3.5">
              <p className="text-white font-semibold">Tech (/tech/)</p>
              <p className="text-[#A7A9AC] mt-1">ElectronicsStore Schema &bull; Laptop &amp; TV &bull; sitemap-tech.xml</p>
            </div>
            <div className="rounded-xl bg-[#080808] border border-white/10 p-3.5">
              <p className="text-[#E5C46B] font-semibold">Gold (/gold/)</p>
              <p className="text-[#A7A9AC] mt-1">FinancialService Schema &bull; Gold Buying &bull; sitemap-gold.xml</p>
            </div>
          </div>
        </div>
      </main>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-full text-xs font-semibold shadow-xl border ${
              toast.isError
                ? 'bg-red-950 border-red-500/40 text-red-200'
                : 'bg-[#111111] border-[#D4AF37]/50 text-[#F5D477]'
            }`}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
