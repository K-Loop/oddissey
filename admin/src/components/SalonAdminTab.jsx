import React, { useCallback, useEffect, useState } from 'react';
import { FaEdit, FaImage, FaPlus, FaSave, FaSearch, FaTrash, FaUpload, FaWhatsapp } from 'react-icons/fa';
import { apiRequest } from '../api/client';
import { deleteUploadedFileIfBackend, formatStorageSize, uploadAndCompressToWebp } from '../utils/imageUpload';
import BranchManagerCard from './BranchManagerCard';

const STATUS_OPTIONS = ['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'];
const SERVICE_OPTIONS = [
  'All',
  'Signature Cuts',
  'Beard Sculpting',
  'Hot-Towel Shave',
  'Dermal & Scalp Care',
  'Groom & Event Styling',
];

export default function SalonAdminTab({ token, onToast }) {
  const [bookings, setBookings] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [branches, setBranches] = useState([]);
  const [settings, setSettings] = useState({
    brandName: 'Oddissey Salon',
    tagline: 'Style. Craft. Legacy.',
    phone: '',
    whatsapp: '',
    address: '',
    hours: '',
  });
  const [filters, setFilters] = useState({ q: '', status: 'All', service: 'All', date: '' });
  const [newBooking, setNewBooking] = useState({
    name: '',
    phone: '',
    service: 'Signature Cuts',
    date: '',
    time: '11:00 AM',
  });
  const [showAdd, setShowAdd] = useState(false);
  const [showAddGallery, setShowAddGallery] = useState(false);
  const [editingGallery, setEditingGallery] = useState(null);
  const [newGalleryItem, setNewGalleryItem] = useState({
    title: '',
    category: 'Signature Cuts',
    image: '',
  });

  const loadData = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (filters.status !== 'All') params.set('status', filters.status);
      if (filters.service !== 'All') params.set('service', filters.service);
      if (filters.date) params.set('date', filters.date);
      if (filters.q.trim()) params.set('q', filters.q.trim());

      const [bList, sData, gList, brList] = await Promise.all([
        apiRequest(`/api/salon/bookings?${params.toString()}`),
        apiRequest('/api/salon/settings'),
        apiRequest('/api/salon/gallery'),
        apiRequest('/api/salon/branches'),
      ]);
      setBookings(bList);
      setSettings(sData);
      setGallery(gList);
      setBranches(brList);
    } catch (err) {
      onToast(err.message, true);
    }
  }, [filters, onToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const updateStatus = async (id, status) => {
    try {
      await apiRequest(`/api/salon/bookings/${id}`, {
        method: 'PATCH',
        body: { status },
        token,
      });
      onToast(`Booking updated to ${status}`);
      loadData();
    } catch (err) {
      onToast(err.message, true);
    }
  };

  const deleteBooking = async (id) => {
    try {
      await apiRequest(`/api/salon/bookings/${id}`, { method: 'DELETE', token });
      onToast('Booking removed');
      loadData();
    } catch (err) {
      onToast(err.message, true);
    }
  };

  const handleAddBooking = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/api/salon/bookings', {
        method: 'POST',
        body: { ...newBooking, status: 'Confirmed' },
      });
      setNewBooking({ name: '', phone: '', service: 'Signature Cuts', date: '', time: '11:00 AM' });
      setShowAdd(false);
      onToast('New salon booking created');
      loadData();
    } catch (err) {
      onToast(err.message, true);
    }
  };

  const saveSettings = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/api/salon/settings', {
        method: 'PUT',
        body: settings,
        token,
      });
      onToast('Salon brand settings saved');
    } catch (err) {
      onToast(err.message, true);
    }
  };

  const handleGalleryFile = async (file) => {
    if (!file) return;
    try {
      const result = await uploadAndCompressToWebp(file, token);
      setNewGalleryItem((prev) => ({ ...prev, image: result.url }));
      onToast(`Converted to WebP (${formatStorageSize(result.bytes)})`);
    } catch (err) {
      onToast(err.message || 'Image upload failed', true);
    }
  };

  const handleAddGallery = async (e) => {
    e.preventDefault();
    if (!newGalleryItem.image) {
      onToast('Please enter an image URL or upload a file', true);
      return;
    }
    try {
      await apiRequest('/api/salon/gallery', {
        method: 'POST',
        body: newGalleryItem,
        token,
      });
      setNewGalleryItem({ title: '', category: 'Signature Cuts', image: '' });
      setShowAddGallery(false);
      onToast('Gallery image added');
      loadData();
    } catch (err) {
      onToast(err.message, true);
    }
  };

  const handleSaveEditGallery = async (e) => {
    e.preventDefault();
    if (!editingGallery) return;
    try {
      const original = gallery.find((g) => g.id === editingGallery.id);
      await apiRequest(`/api/salon/gallery/${editingGallery.id}`, {
        method: 'PATCH',
        body: {
          title: editingGallery.title,
          category: editingGallery.category,
          image: editingGallery.image,
        },
        token,
      });
      if (original?.image && original.image !== editingGallery.image) {
        await deleteUploadedFileIfBackend(original.image, token);
      }
      setEditingGallery(null);
      onToast('Gallery image updated');
      loadData();
    } catch (err) {
      onToast(err.message, true);
    }
  };

  const deleteGalleryItem = async (item) => {
    try {
      await apiRequest(`/api/salon/gallery/${item.id}`, { method: 'DELETE', token });
      await deleteUploadedFileIfBackend(item.image, token);
      onToast('Gallery image removed from storage');
      loadData();
    } catch (err) {
      onToast(err.message, true);
    }
  };

  return (
    <div className="space-y-8">
      {/* Bookings Filter & Actions */}
      <div className="rounded-2xl bg-[#111111] border border-[#D4AF37]/20 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-white/10">
          <div>
            <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl font-semibold text-white">
              Salon Bookings &amp; Chair Reservations
            </h2>
            <p className="text-xs text-[#A7A9AC] mt-0.5">
              Filter by status, service, date, or guest name/phone.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAdd((p) => !p)}
            className="self-start inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F5D477] text-[#050505] text-xs font-semibold cursor-pointer"
          >
            <FaPlus className="w-3 h-3" />
            <span>{showAdd ? 'Cancel' : 'Add Booking'}</span>
          </button>
        </div>

        {/* Add Booking Inline Form */}
        {showAdd && (
          <form onSubmit={handleAddBooking} className="mt-5 p-4 rounded-xl bg-[#080808] border border-[#D4AF37]/25 grid grid-cols-1 sm:grid-cols-5 gap-3">
            <input
              type="text"
              required
              placeholder="Client Name"
              value={newBooking.name}
              onChange={(e) => setNewBooking({ ...newBooking, name: e.target.value })}
              className="px-3 py-2 rounded-lg bg-[#111111] border border-white/15 text-xs text-white"
            />
            <input
              type="tel"
              required
              placeholder="Phone"
              value={newBooking.phone}
              onChange={(e) => setNewBooking({ ...newBooking, phone: e.target.value })}
              className="px-3 py-2 rounded-lg bg-[#111111] border border-white/15 text-xs text-white"
            />
            <select
              value={newBooking.service}
              onChange={(e) => setNewBooking({ ...newBooking, service: e.target.value })}
              className="px-3 py-2 rounded-lg bg-[#111111] border border-white/15 text-xs text-white"
            >
              {SERVICE_OPTIONS.filter((s) => s !== 'All').map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <input
              type="date"
              required
              value={newBooking.date}
              onChange={(e) => setNewBooking({ ...newBooking, date: e.target.value })}
              className="px-3 py-2 rounded-lg bg-[#111111] border border-white/15 text-xs text-white [color-scheme:dark]"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-white text-[#050505] text-xs font-semibold cursor-pointer"
            >
              Save Booking
            </button>
          </form>
        )}

        {/* Filter Bar */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative">
            <FaSearch className="w-3.5 h-3.5 text-[#A7A9AC] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search guest or phone..."
              value={filters.q}
              onChange={(e) => setFilters({ ...filters, q: e.target.value })}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#080808] border border-white/12 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            className="px-3 py-2 rounded-xl bg-[#080808] border border-white/12 text-xs text-white"
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>Status: {s}</option>
            ))}
          </select>
          <select
            value={filters.service}
            onChange={(e) => setFilters({ ...filters, service: e.target.value })}
            className="px-3 py-2 rounded-xl bg-[#080808] border border-white/12 text-xs text-white"
          >
            {SERVICE_OPTIONS.map((s) => (
              <option key={s} value={s}>Service: {s}</option>
            ))}
          </select>
          <input
            type="date"
            value={filters.date}
            onChange={(e) => setFilters({ ...filters, date: e.target.value })}
            className="px-3 py-2 rounded-xl bg-[#080808] border border-white/12 text-xs text-white [color-scheme:dark]"
          />
        </div>

        {/* Bookings Table */}
        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-[#A7A9AC] uppercase tracking-wider">
                <th className="py-3 pr-4">Guest</th>
                <th className="py-3 pr-4">Service</th>
                <th className="py-3 pr-4">Date &amp; Time</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-8 text-center text-[#A7A9AC]">
                    No salon bookings match the current filters.
                  </td>
                </tr>
              ) : (
                bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-white/[0.02]">
                    <td className="py-3.5 pr-4">
                      <p className="font-semibold text-white">{b.name}</p>
                      <p className="text-[#A7A9AC]">{b.phone}</p>
                    </td>
                    <td className="py-3.5 pr-4 text-[#F5D477]">{b.service}</td>
                    <td className="py-3.5 pr-4 text-[#E5E4E2]">
                      {b.date} &bull; {b.time}
                    </td>
                    <td className="py-3.5 pr-4">
                      <select
                        value={b.status}
                        onChange={(e) => updateStatus(b.id, e.target.value)}
                        className="px-2.5 py-1 rounded-lg bg-[#171717] border border-[#D4AF37]/30 text-xs text-white"
                      >
                        {STATUS_OPTIONS.filter((s) => s !== 'All').map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3.5 text-right space-x-2 whitespace-nowrap">
                      <a
                        href={`https://wa.me/${b.phone.replace(/\D/g, '')}?text=${encodeURIComponent(
                          `Hello ${b.name}, confirming your ${b.service} appointment at Oddissey Salon on ${b.date} at ${b.time}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#171717] border border-white/15 text-[#F5D477] hover:bg-[#D4AF37] hover:text-[#050505] transition-colors"
                        title="Message on WhatsApp"
                      >
                        <FaWhatsapp className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => deleteBooking(b.id)}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#171717] border border-white/15 text-[#A7A9AC] hover:text-red-400 cursor-pointer"
                        title="Delete booking"
                      >
                        <FaTrash className="w-3 h-3" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Salon Brand & Contact Settings */}
      <form onSubmit={saveSettings} className="rounded-2xl bg-[#111111] border border-[#D4AF37]/20 p-6">
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
          <div>
            <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-white">
              Salon Brand &amp; Contact Settings
            </h3>
            <p className="text-xs text-[#A7A9AC]">Update salon contact details &amp; tagline.</p>
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white text-[#050505] text-xs font-semibold cursor-pointer"
          >
            <FaSave className="w-3.5 h-3.5" />
            <span>Save Settings</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="block text-[#A7A9AC] mb-1">Brand Name</label>
            <input
              type="text"
              value={settings.brandName || ''}
              onChange={(e) => setSettings({ ...settings, brandName: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080808] border border-white/12 text-white"
            />
          </div>
          <div>
            <label className="block text-[#A7A9AC] mb-1">Tagline</label>
            <input
              type="text"
              value={settings.tagline || ''}
              onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080808] border border-white/12 text-white"
            />
          </div>
          <div>
            <label className="block text-[#A7A9AC] mb-1">Phone</label>
            <input
              type="text"
              value={settings.phone || ''}
              onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080808] border border-white/12 text-white"
            />
          </div>
          <div>
            <label className="block text-[#A7A9AC] mb-1">WhatsApp Number (Digits)</label>
            <input
              type="text"
              value={settings.whatsapp || ''}
              onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080808] border border-white/12 text-white"
            />
          </div>
          <div>
            <label className="block text-[#A7A9AC] mb-1">Address</label>
            <input
              type="text"
              value={settings.address || ''}
              onChange={(e) => setSettings({ ...settings, address: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080808] border border-white/12 text-white"
            />
          </div>
          <div>
            <label className="block text-[#A7A9AC] mb-1">Working Hours</label>
            <input
              type="text"
              value={settings.hours || ''}
              onChange={(e) => setSettings({ ...settings, hours: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080808] border border-white/12 text-white"
            />
          </div>
        </div>
      </form>

      {/* Salon Gallery Manager */}
      <div className="rounded-2xl bg-[#111111] border border-[#D4AF37]/20 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
          <div>
            <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-white">
              Salon Gallery Images
            </h3>
            <p className="text-xs text-[#A7A9AC]">
              Manage grooming portfolio photos for Oddissey Salon.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAddGallery((p) => !p)}
            className="self-start inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F5D477] text-[#050505] text-xs font-semibold cursor-pointer"
          >
            <FaPlus className="w-3 h-3" />
            <span>{showAddGallery ? 'Cancel' : 'Add Gallery Image'}</span>
          </button>
        </div>

        {showAddGallery && (
          <form onSubmit={handleAddGallery} className="mt-5 p-4 rounded-xl bg-[#080808] border border-[#D4AF37]/25 space-y-3 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                required
                placeholder="Photo Title (e.g. Executive Taper)"
                value={newGalleryItem.title}
                onChange={(e) => setNewGalleryItem({ ...newGalleryItem, title: e.target.value })}
                className="px-3 py-2 rounded-lg bg-[#111111] border border-white/15 text-white"
              />
              <select
                value={newGalleryItem.category}
                onChange={(e) => setNewGalleryItem({ ...newGalleryItem, category: e.target.value })}
                className="px-3 py-2 rounded-lg bg-[#111111] border border-white/15 text-white"
              >
                {SERVICE_OPTIONS.filter((s) => s !== 'All').map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-white text-[#050505] font-semibold cursor-pointer"
              >
                Save Photo
              </button>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <input
                type="url"
                placeholder="Image URL (https://...)"
                value={newGalleryItem.image}
                onChange={(e) => setNewGalleryItem({ ...newGalleryItem, image: e.target.value })}
                className="flex-1 w-full px-3 py-2 rounded-lg bg-[#111111] border border-white/15 text-white"
              />
              <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#171717] border border-white/15 text-white hover:border-[#D4AF37] cursor-pointer shrink-0">
                <FaUpload className="w-3 h-3" />
                <span>Upload Image</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleGalleryFile(e.target.files?.[0])}
                />
              </label>
              {newGalleryItem.image && (
                <img
                  src={newGalleryItem.image}
                  alt="Gallery preview"
                  className="w-12 h-12 rounded-lg object-cover border border-[#D4AF37]/40 shrink-0"
                />
              )}
            </div>
          </form>
        )}

        {editingGallery && (
          <form onSubmit={handleSaveEditGallery} className="mt-5 p-4 rounded-xl bg-[#080808] border border-[#D4AF37]/40 space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[#F5D477] uppercase tracking-wider">Edit Gallery Photo: {editingGallery.title}</span>
              <button type="button" onClick={() => setEditingGallery(null)} className="text-[#A7A9AC] hover:text-white cursor-pointer">
                Cancel
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                required
                value={editingGallery.title}
                onChange={(e) => setEditingGallery({ ...editingGallery, title: e.target.value })}
                className="px-3 py-2 rounded-lg bg-[#111111] border border-white/15 text-white"
              />
              <select
                value={editingGallery.category}
                onChange={(e) => setEditingGallery({ ...editingGallery, category: e.target.value })}
                className="px-3 py-2 rounded-lg bg-[#111111] border border-white/15 text-white"
              >
                {SERVICE_OPTIONS.filter((s) => s !== 'All').map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <button type="submit" className="px-4 py-2 rounded-lg bg-white text-[#050505] font-semibold cursor-pointer">
                Save Changes
              </button>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <input
                type="url"
                placeholder="Image URL"
                value={editingGallery.image || ''}
                onChange={(e) => setEditingGallery({ ...editingGallery, image: e.target.value })}
                className="flex-1 w-full px-3 py-2 rounded-lg bg-[#111111] border border-white/15 text-white"
              />
              <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#171717] border border-white/15 text-white hover:border-[#D4AF37] cursor-pointer shrink-0">
                <FaUpload className="w-3 h-3" />
                <span>Replace WebP</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    try {
                      const result = await uploadAndCompressToWebp(file, token);
                      setEditingGallery((prev) => ({ ...prev, image: result.url }));
                      onToast(`Converted to WebP (${formatStorageSize(result.bytes)})`);
                    } catch (err) {
                      onToast(err.message || 'Upload failed', true);
                    }
                  }}
                />
              </label>
            </div>
          </form>
        )}

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {gallery.map((item) => (
            <div key={item.id} className="rounded-xl overflow-hidden bg-[#080808] border border-white/10 group">
              <div className="relative h-44 bg-[#171717] flex items-center justify-center overflow-hidden">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <FaImage className="w-6 h-6 text-[#A7A9AC]" />
                )}
                <div className="absolute top-3 right-3 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setEditingGallery({ ...item })}
                    className="w-8 h-8 rounded-lg bg-black/75 border border-white/15 text-[#A7A9AC] hover:text-white flex items-center justify-center cursor-pointer"
                    aria-label={`Edit ${item.title}`}
                    title="Edit photo"
                  >
                    <FaEdit className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteGalleryItem(item)}
                    className="w-8 h-8 rounded-lg bg-black/75 border border-white/15 text-[#A7A9AC] hover:text-red-400 flex items-center justify-center cursor-pointer"
                    aria-label={`Remove ${item.title}`}
                    title="Delete photo & free storage"
                  >
                    <FaTrash className="w-3 h-3" />
                  </button>
                </div>
              </div>
              <div className="p-3.5 flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="text-[11px] text-[#D4AF37]">{item.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Salon Branches & Map Coordinates */}
      <BranchManagerCard
        division="salon"
        branches={branches}
        onReload={loadData}
        onToast={onToast}
        accentClass="border-[#D4AF37]/20"
        badgeClass="text-[#E5C46B]"
      />
    </div>
  );
}
