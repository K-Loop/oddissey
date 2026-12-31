import React, { useState } from 'react';
import { FaEdit, FaExternalLinkAlt, FaMapMarkerAlt, FaPlus, FaTrash } from 'react-icons/fa';
import { apiRequest } from '../api/client';
import { getDirectMapUrl, getGoogleMapsEmbedUrl } from '../utils/mapUtils';

export default function BranchManagerCard({
  division,
  branches = [],
  onReload,
  onToast,
  accentClass = 'border-[#D4AF37]/20',
  badgeClass = 'text-[#E5C46B]',
}) {
  const [newBranch, setNewBranch] = useState({
    city: '',
    name: '',
    address: '',
    phone: '',
    hours: 'Mon - Sun: 10:00 AM - 8:00 PM',
    mapUrl: '',
  });
  const [editingBranch, setEditingBranch] = useState(null);

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingBranch) return;
    try {
      await apiRequest(`/api/${division}/branches/${editingBranch.id}`, {
        method: 'PATCH',
        body: editingBranch,
      });
      setEditingBranch(null);
      onToast('Branch updated');
      onReload();
    } catch (err) {
      onToast(err.message, true);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await apiRequest(`/api/${division}/branches`, {
        method: 'POST',
        body: newBranch,
      });
      setNewBranch({
        city: '',
        name: '',
        address: '',
        phone: '',
        hours: 'Mon - Sun: 10:00 AM - 8:00 PM',
        mapUrl: '',
      });
      onToast(`Branch added to Oddissey ${division.toUpperCase()}`);
      onReload();
    } catch (err) {
      onToast(err.message, true);
    }
  };

  const handleDelete = async (id) => {
    try {
      await apiRequest(`/api/${division}/branches/${id}`, { method: 'DELETE' });
      onToast('Branch removed');
      onReload();
    } catch (err) {
      onToast(err.message, true);
    }
  };

  const gridColsClass =
    branches.length <= 1
      ? 'grid-cols-1'
      : branches.length === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <div className={`rounded-2xl bg-[#111111] border ${accentClass} p-6`}>
      <div className="mb-4">
        <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-white">
          Branch Locations &amp; Map Coordinates ({branches.length})
        </h3>
        <p className="text-xs text-[#A7A9AC] mt-0.5">
          Add branches with a Google Maps link or coordinates — the public page dynamically fits and renders the live map.
        </p>
      </div>

      <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 mb-6 text-xs">
        <input
          type="text"
          required
          placeholder="City (e.g. Mumbai)"
          value={newBranch.city}
          onChange={(e) => setNewBranch({ ...newBranch, city: e.target.value })}
          className="px-3 py-2 rounded-lg bg-[#080808] border border-white/12 text-white"
        />
        <input
          type="text"
          required
          placeholder="Branch Name"
          value={newBranch.name}
          onChange={(e) => setNewBranch({ ...newBranch, name: e.target.value })}
          className="px-3 py-2 rounded-lg bg-[#080808] border border-white/12 text-white"
        />
        <input
          type="text"
          required
          placeholder="Full Address"
          value={newBranch.address}
          onChange={(e) => setNewBranch({ ...newBranch, address: e.target.value })}
          className="px-3 py-2 rounded-lg bg-[#080808] border border-white/12 text-white"
        />
        <input
          type="tel"
          required
          placeholder="Phone"
          value={newBranch.phone}
          onChange={(e) => setNewBranch({ ...newBranch, phone: e.target.value })}
          className="px-3 py-2 rounded-lg bg-[#080808] border border-white/12 text-white"
        />
        <input
          type="text"
          placeholder="Google Maps Link or Lat,Lng"
          value={newBranch.mapUrl}
          onChange={(e) => setNewBranch({ ...newBranch, mapUrl: e.target.value })}
          className="px-3 py-2 rounded-lg bg-[#080808] border border-white/12 text-white"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-white text-[#050505] font-semibold cursor-pointer"
        >
          <FaPlus className="w-3 h-3" />
          <span>Add Branch</span>
        </button>
      </form>

      <div className={`grid ${gridColsClass} gap-4 text-xs`}>
        {branches.map((b) => {
          const embedUrl = getGoogleMapsEmbedUrl(b.mapUrl, b.address);
          const directUrl = getDirectMapUrl(b.mapUrl, b.address);
          return (
            <div key={b.id} className="rounded-xl bg-[#080808] border border-white/10 overflow-hidden flex flex-col justify-between">
              <div className="p-4 flex items-start justify-between gap-3">
                <div>
                  <span className={`text-[10px] uppercase tracking-wider ${badgeClass}`}>{b.city}</span>
                  <p className="font-semibold text-white mt-0.5">{b.name}</p>
                  <p className="text-[#A7A9AC] mt-1 flex items-start gap-1.5">
                    <FaMapMarkerAlt className="w-3 h-3 mt-0.5 shrink-0" />
                    <span>{b.address}</span>
                  </p>
                  <p className="text-[#E5E4E2] mt-1">{b.phone}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setEditingBranch({ ...b })}
                    className="text-[#A7A9AC] hover:text-white cursor-pointer"
                    title="Edit branch"
                  >
                    <FaEdit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(b.id)}
                    className="text-[#A7A9AC] hover:text-red-400 cursor-pointer"
                    title="Remove branch"
                  >
                    <FaTrash className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              {embedUrl && (
                <div className="border-t border-white/10">
                  <iframe
                    title={`Map for ${b.name}`}
                    src={embedUrl}
                    loading="lazy"
                    className="w-full h-36 border-0 grayscale contrast-125 opacity-90"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <a
                    href={directUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 flex items-center justify-between text-[11px] text-[#A7A9AC] hover:text-white bg-[#050505]"
                  >
                    <span>Open Google Maps</span>
                    <FaExternalLinkAlt className="w-2.5 h-2.5" />
                  </a>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {editingBranch && (
        <form onSubmit={handleSaveEdit} className="mt-5 p-4 rounded-xl bg-[#080808] border border-white/25 space-y-3 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-white uppercase tracking-wider">Edit Branch: {editingBranch.name}</span>
            <button type="button" onClick={() => setEditingBranch(null)} className="text-[#A7A9AC] hover:text-white cursor-pointer">
              Cancel
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            <input
              type="text"
              required
              value={editingBranch.city}
              onChange={(e) => setEditingBranch({ ...editingBranch, city: e.target.value })}
              className="px-3 py-2 rounded-lg bg-[#111111] border border-white/12 text-white"
            />
            <input
              type="text"
              required
              value={editingBranch.name}
              onChange={(e) => setEditingBranch({ ...editingBranch, name: e.target.value })}
              className="px-3 py-2 rounded-lg bg-[#111111] border border-white/12 text-white"
            />
            <input
              type="text"
              required
              value={editingBranch.address}
              onChange={(e) => setEditingBranch({ ...editingBranch, address: e.target.value })}
              className="px-3 py-2 rounded-lg bg-[#111111] border border-white/12 text-white"
            />
            <input
              type="tel"
              required
              value={editingBranch.phone}
              onChange={(e) => setEditingBranch({ ...editingBranch, phone: e.target.value })}
              className="px-3 py-2 rounded-lg bg-[#111111] border border-white/12 text-white"
            />
            <input
              type="text"
              placeholder="Google Maps Link or Lat,Lng"
              value={editingBranch.mapUrl || ''}
              onChange={(e) => setEditingBranch({ ...editingBranch, mapUrl: e.target.value })}
              className="px-3 py-2 rounded-lg bg-[#111111] border border-white/12 text-white"
            />
            <button type="submit" className="px-4 py-2 rounded-lg bg-white text-[#050505] font-semibold cursor-pointer">
              Save Branch
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
