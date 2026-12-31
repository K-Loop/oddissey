import React, { useCallback, useEffect, useState } from 'react';
import { FaEdit, FaImage, FaPlus, FaSearch, FaTrash, FaUpload, FaWhatsapp } from 'react-icons/fa';
import { apiRequest } from '../api/client';
import { deleteUploadedFileIfBackend, formatStorageSize, uploadAndCompressToWebp } from '../utils/imageUpload';
import BranchManagerCard from './BranchManagerCard';

const PRODUCT_CATS = ['All', 'AE Smart TVs', 'Zebronics Speakers & Woofers', 'CPU Cabinets', 'Electronic Items'];
const REPAIR_STATUSES = ['All', 'Received', 'Diagnosing', 'In Repair', 'Ready', 'Delivered'];
const REPAIR_BRANDS = ['All', 'Apple MacBook', 'Dell XPS / Inspiron', 'HP Spectre / Pavilion', 'Lenovo ThinkPad / Legion', 'Asus ROG / ZenBook', 'MSI / Acer', 'AE Smart TV', 'Samsung / LG / Sony TV', 'Other'];

export default function TechAdminTab({ token, onToast }) {
  const [products, setProducts] = useState([]);
  const [repairs, setRepairs] = useState([]);
  const [branches, setBranches] = useState([]);
  const [pFilters, setPFilters] = useState({ q: '', category: 'All', inStock: 'All' });
  const [rFilters, setRFilters] = useState({ q: '', brand: 'All', status: 'All' });
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [newProduct, setNewProduct] = useState({
    name: '',
    sku: '',
    category: 'AE Smart TVs',
    brand: 'AE',
    spec: '',
    priceValue: 29990,
    image: '',
    badge: 'New',
  });

  const handleImageFile = async (file, onDone) => {
    if (!file) return;
    try {
      const result = await uploadAndCompressToWebp(file, token);
      onDone(result.url);
      onToast(`Converted to WebP (${formatStorageSize(result.bytes)})`);
    } catch (err) {
      onToast(err.message || 'Image upload failed', true);
    }
  };

  const loadData = useCallback(async () => {
    try {
      const pParams = new URLSearchParams();
      if (pFilters.category !== 'All') pParams.set('category', pFilters.category);
      if (pFilters.inStock !== 'All') pParams.set('inStock', pFilters.inStock);
      if (pFilters.q.trim()) pParams.set('q', pFilters.q.trim());

      const rParams = new URLSearchParams();
      if (rFilters.brand !== 'All') rParams.set('brand', rFilters.brand);
      if (rFilters.status !== 'All') rParams.set('status', rFilters.status);
      if (rFilters.q.trim()) rParams.set('q', rFilters.q.trim());

      const [pList, rList, brList] = await Promise.all([
        apiRequest(`/api/tech/products?${pParams.toString()}`),
        apiRequest(`/api/tech/repairs?${rParams.toString()}`),
        apiRequest('/api/tech/branches'),
      ]);
      setProducts(pList);
      setRepairs(rList);
      setBranches(brList);
    } catch (err) {
      onToast(err.message, true);
    }
  }, [pFilters, rFilters, onToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/api/tech/products', {
        method: 'POST',
        body: newProduct,
        token,
      });
      setNewProduct({ name: '', sku: '', category: 'Smart TVs', brand: 'Oddissey Vision', spec: '', priceValue: 29990, image: '', badge: 'New' });
      setShowAddProduct(false);
      onToast('Product added to Oddissey Tech Store');
      loadData();
    } catch (err) {
      onToast(err.message, true);
    }
  };

  const toggleStock = async (product) => {
    try {
      await apiRequest(`/api/tech/products/${product.id}`, {
        method: 'PATCH',
        body: { inStock: !product.inStock },
        token,
      });
      onToast(`${product.name} stock updated`);
      loadData();
    } catch (err) {
      onToast(err.message, true);
    }
  };

  const updatePrice = async (id, priceValue) => {
    try {
      await apiRequest(`/api/tech/products/${id}`, {
        method: 'PATCH',
        body: { priceValue: Number(priceValue) },
        token,
      });
      onToast('Product price updated');
      loadData();
    } catch (err) {
      onToast(err.message, true);
    }
  };

  const updateImage = async (id, image, prevImage) => {
    try {
      await apiRequest(`/api/tech/products/${id}`, {
        method: 'PATCH',
        body: { image },
        token,
      });
      if (prevImage && prevImage !== image) {
        await deleteUploadedFileIfBackend(prevImage, token);
      }
      onToast('Product image updated');
      loadData();
    } catch (err) {
      onToast(err.message, true);
    }
  };

  const handleSaveEditProduct = async (e) => {
    e.preventDefault();
    if (!editingProduct) return;
    try {
      const original = products.find((p) => p.id === editingProduct.id);
      await apiRequest(`/api/tech/products/${editingProduct.id}`, {
        method: 'PATCH',
        body: {
          name: editingProduct.name,
          sku: editingProduct.sku,
          category: editingProduct.category,
          spec: editingProduct.spec,
          priceValue: Number(editingProduct.priceValue),
          image: editingProduct.image,
        },
        token,
      });
      if (original?.image && original.image !== editingProduct.image) {
        await deleteUploadedFileIfBackend(original.image, token);
      }
      setEditingProduct(null);
      onToast('Product updated');
      loadData();
    } catch (err) {
      onToast(err.message, true);
    }
  };

  const deleteProduct = async (product) => {
    try {
      await apiRequest(`/api/tech/products/${product.id}`, { method: 'DELETE', token });
      await deleteUploadedFileIfBackend(product.image, token);
      onToast('Product and image removed from storage');
      loadData();
    } catch (err) {
      onToast(err.message, true);
    }
  };

  const updateRepairStatus = async (id, status) => {
    try {
      await apiRequest(`/api/tech/repairs/${id}`, {
        method: 'PATCH',
        body: { status },
        token,
      });
      onToast(`Repair ticket marked ${status}`);
      loadData();
    } catch (err) {
      onToast(err.message, true);
    }
  };

  const deleteRepair = async (id) => {
    try {
      await apiRequest(`/api/tech/repairs/${id}`, { method: 'DELETE', token });
      onToast('Repair ticket deleted');
      loadData();
    } catch (err) {
      onToast(err.message, true);
    }
  };

  return (
    <div className="space-y-8">
      {/* Electronics Catalog Manager */}
      <div className="rounded-2xl bg-[#111111] border border-white/15 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
          <div>
            <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl font-semibold text-white">
              Electronics Store Catalog
            </h2>
            <p className="text-xs text-[#A7A9AC]">
              Add, edit price/stock, or remove TVs, Cabinets, Speakers &amp; Electronics.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAddProduct((p) => !p)}
            className="self-start inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#050505] text-xs font-semibold cursor-pointer"
          >
            <FaPlus className="w-3 h-3" />
            <span>{showAddProduct ? 'Cancel' : 'Add Product'}</span>
          </button>
        </div>

        {showAddProduct && (
          <form onSubmit={handleAddProduct} className="mt-5 p-4 rounded-xl bg-[#050505] border border-white/15 space-y-3 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              <input
                type="text"
                required
                placeholder="Product Name"
                value={newProduct.name}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                className="px-3 py-2 rounded-lg bg-[#111111] border border-white/15 text-white"
              />
              <input
                type="text"
                placeholder="SKU (optional)"
                value={newProduct.sku}
                onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })}
                className="px-3 py-2 rounded-lg bg-[#111111] border border-white/15 text-white"
              />
              <select
                value={newProduct.category}
                onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                className="px-3 py-2 rounded-lg bg-[#111111] border border-white/15 text-white"
              >
                {PRODUCT_CATS.filter((c) => c !== 'All').map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <input
                type="text"
                required
                placeholder="Specs"
                value={newProduct.spec}
                onChange={(e) => setNewProduct({ ...newProduct, spec: e.target.value })}
                className="px-3 py-2 rounded-lg bg-[#111111] border border-white/15 text-white"
              />
              <input
                type="number"
                required
                placeholder="Price (₹)"
                value={newProduct.priceValue}
                onChange={(e) => setNewProduct({ ...newProduct, priceValue: Number(e.target.value) })}
                className="px-3 py-2 rounded-lg bg-[#111111] border border-white/15 text-white"
              />
              <button type="submit" className="px-4 py-2 rounded-lg bg-white text-[#050505] font-semibold cursor-pointer">
                Save Item
              </button>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-1">
              <input
                type="url"
                placeholder="Image URL (https://...)"
                value={newProduct.image}
                onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                className="flex-1 w-full px-3 py-2 rounded-lg bg-[#111111] border border-white/15 text-white"
              />
              <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#171717] border border-white/15 text-white hover:border-white/40 cursor-pointer shrink-0">
                <FaUpload className="w-3 h-3" />
                <span>Upload Image</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleImageFile(e.target.files?.[0], (url) => setNewProduct((prev) => ({ ...prev, image: url })))}
                />
              </label>
              {newProduct.image && (
                <img
                  src={newProduct.image}
                  alt="Preview"
                  className="w-10 h-10 rounded-lg object-cover border border-white/20 shrink-0"
                />
              )}
            </div>
          </form>
        )}

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="relative">
            <FaSearch className="w-3.5 h-3.5 text-[#A7A9AC] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search name, SKU, or specs..."
              value={pFilters.q}
              onChange={(e) => setPFilters({ ...pFilters, q: e.target.value })}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#050505] border border-white/12 text-xs text-white"
            />
          </div>
          <select
            value={pFilters.category}
            onChange={(e) => setPFilters({ ...pFilters, category: e.target.value })}
            className="px-3 py-2 rounded-xl bg-[#050505] border border-white/12 text-xs text-white"
          >
            {PRODUCT_CATS.map((c) => <option key={c} value={c}>Category: {c}</option>)}
          </select>
          <select
            value={pFilters.inStock}
            onChange={(e) => setPFilters({ ...pFilters, inStock: e.target.value })}
            className="px-3 py-2 rounded-xl bg-[#050505] border border-white/12 text-xs text-white"
          >
            <option value="All">Stock: All</option>
            <option value="true">In Stock Only</option>
            <option value="false">Out of Stock</option>
          </select>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-[#A7A9AC] uppercase tracking-wider">
                <th className="py-3 pr-4">Product</th>
                <th className="py-3 pr-4">Category</th>
                <th className="py-3 pr-4">Price (₹)</th>
                <th className="py-3 pr-4">Stock</th>
                <th className="py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-white/[0.02]">
                  <td className="py-3.5 pr-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#050505] border border-white/15 shrink-0 flex items-center justify-center">
                        {p.image ? (
                          <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                        ) : (
                          <FaImage className="w-4 h-4 text-[#A7A9AC]" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-white">{p.name}</p>
                        <p className="text-[#A7A9AC]">{p.sku} &bull; {p.spec}</p>
                        <div className="mt-1.5 flex items-center gap-2">
                          <input
                            type="url"
                            defaultValue={p.image || ''}
                            placeholder="Paste image URL..."
                            onBlur={(e) => {
                              if (e.target.value.trim() !== (p.image || '')) {
                                updateImage(p.id, e.target.value.trim());
                              }
                            }}
                            className="w-44 px-2 py-1 rounded bg-[#050505] border border-white/10 text-[11px] text-[#A7A9AC] focus:text-white"
                          />
                          <label className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#171717] border border-white/15 text-[11px] text-white cursor-pointer hover:border-white/35">
                            <FaUpload className="w-2.5 h-2.5" />
                            <span>File</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => handleImageFile(e.target.files?.[0], (url) => updateImage(p.id, url, p.image))}
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 pr-4 text-[#E5E4E2]">{p.category}</td>
                  <td className="py-3.5 pr-4">
                    <input
                      type="number"
                      defaultValue={p.priceValue}
                      onBlur={(e) => {
                        if (Number(e.target.value) !== p.priceValue) {
                          updatePrice(p.id, e.target.value);
                        }
                      }}
                      className="w-24 px-2.5 py-1 rounded-lg bg-[#050505] border border-white/15 text-white font-semibold"
                    />
                  </td>
                  <td className="py-3.5 pr-4">
                    <button
                      type="button"
                      onClick={() => toggleStock(p)}
                      className={`px-3 py-1 rounded-full text-[11px] font-medium cursor-pointer ${
                        p.inStock
                          ? 'bg-white text-[#050505]'
                          : 'bg-[#171717] border border-white/20 text-[#A7A9AC]'
                      }`}
                    >
                      {p.inStock ? 'In Stock' : 'Out of Stock'}
                    </button>
                  </td>
                  <td className="py-3.5 text-right whitespace-nowrap space-x-2">
                    <button
                      type="button"
                      onClick={() => setEditingProduct({ ...p })}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#171717] border border-white/15 text-[#A7A9AC] hover:text-white cursor-pointer"
                      title="Edit product"
                    >
                      <FaEdit className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteProduct(p)}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#171717] border border-white/15 text-[#A7A9AC] hover:text-red-400 cursor-pointer"
                      title="Delete product & free storage"
                    >
                      <FaTrash className="w-3 h-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {editingProduct && (
          <form onSubmit={handleSaveEditProduct} className="mt-5 p-4 rounded-xl bg-[#050505] border border-white/25 space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-white uppercase tracking-wider">Edit Product: {editingProduct.name}</span>
              <button type="button" onClick={() => setEditingProduct(null)} className="text-[#A7A9AC] hover:text-white cursor-pointer">
                Cancel
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              <input
                type="text"
                required
                value={editingProduct.name}
                onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                className="px-3 py-2 rounded-lg bg-[#111111] border border-white/15 text-white"
              />
              <input
                type="text"
                value={editingProduct.sku || ''}
                onChange={(e) => setEditingProduct({ ...editingProduct, sku: e.target.value })}
                className="px-3 py-2 rounded-lg bg-[#111111] border border-white/15 text-white"
              />
              <select
                value={editingProduct.category}
                onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                className="px-3 py-2 rounded-lg bg-[#111111] border border-white/15 text-white"
              >
                {PRODUCT_CATS.filter((c) => c !== 'All').map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <input
                type="text"
                required
                value={editingProduct.spec}
                onChange={(e) => setEditingProduct({ ...editingProduct, spec: e.target.value })}
                className="px-3 py-2 rounded-lg bg-[#111111] border border-white/15 text-white"
              />
              <input
                type="number"
                required
                value={editingProduct.priceValue}
                onChange={(e) => setEditingProduct({ ...editingProduct, priceValue: Number(e.target.value) })}
                className="px-3 py-2 rounded-lg bg-[#111111] border border-white/15 text-white"
              />
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <input
                type="url"
                placeholder="Image URL"
                value={editingProduct.image || ''}
                onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })}
                className="flex-1 w-full px-3 py-2 rounded-lg bg-[#111111] border border-white/15 text-white"
              />
              <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#171717] border border-white/15 text-white hover:border-white/40 cursor-pointer shrink-0">
                <FaUpload className="w-3 h-3" />
                <span>Upload WebP</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleImageFile(e.target.files?.[0], (url) => setEditingProduct((prev) => ({ ...prev, image: url })))}
                />
              </label>
              <button type="submit" className="px-5 py-2 rounded-lg bg-white text-[#050505] font-semibold cursor-pointer">
                Save Changes
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Laptop & TV Repair Tickets */}
      <div className="rounded-2xl bg-[#111111] border border-white/15 p-6">
        <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-white">
          Laptop &amp; TV Repair Bench Tickets
        </h3>
        <p className="text-xs text-[#A7A9AC] mb-5">
          Filter by device brand, repair status, or customer details.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
          <div className="relative">
            <FaSearch className="w-3.5 h-3.5 text-[#A7A9AC] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search customer, model, issue..."
              value={rFilters.q}
              onChange={(e) => setRFilters({ ...rFilters, q: e.target.value })}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#050505] border border-white/12 text-xs text-white"
            />
          </div>
          <select
            value={rFilters.brand}
            onChange={(e) => setRFilters({ ...rFilters, brand: e.target.value })}
            className="px-3 py-2 rounded-xl bg-[#050505] border border-white/12 text-xs text-white"
          >
            {REPAIR_BRANDS.map((b) => <option key={b} value={b}>Brand: {b}</option>)}
          </select>
          <select
            value={rFilters.status}
            onChange={(e) => setRFilters({ ...rFilters, status: e.target.value })}
            className="px-3 py-2 rounded-xl bg-[#050505] border border-white/12 text-xs text-white"
          >
            {REPAIR_STATUSES.map((s) => <option key={s} value={s}>Status: {s}</option>)}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-[#A7A9AC] uppercase tracking-wider">
                <th className="py-3 pr-4">Customer</th>
                <th className="py-3 pr-4">Device &amp; Service</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {repairs.map((r) => (
                <tr key={r.id} className="hover:bg-white/[0.02]">
                  <td className="py-3.5 pr-4">
                    <p className="font-semibold text-white">{r.name}</p>
                    <p className="text-[#A7A9AC]">{r.phone}</p>
                  </td>
                  <td className="py-3.5 pr-4">
                    <p className="font-medium text-white">{r.device} ({r.brand})</p>
                    <p className="text-[#A7A9AC]">{r.service} &bull; {r.issue}</p>
                  </td>
                  <td className="py-3.5 pr-4">
                    <select
                      value={r.status}
                      onChange={(e) => updateRepairStatus(r.id, e.target.value)}
                      className="px-2.5 py-1 rounded-lg bg-[#050505] border border-white/20 text-xs text-white"
                    >
                      {REPAIR_STATUSES.filter((s) => s !== 'All').map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3.5 text-right space-x-2 whitespace-nowrap">
                    <a
                      href={`https://wa.me/${r.phone.replace(/\D/g, '')}?text=${encodeURIComponent(
                        `Hello ${r.name}, update on your ${r.device} repair at Oddissey Tech: Status is now ${r.status}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#171717] border border-white/15 text-white hover:bg-white hover:text-[#050505]"
                    >
                      <FaWhatsapp className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => deleteRepair(r.id)}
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

      {/* Tech Branches & Map Coordinates */}
      <BranchManagerCard
        division="tech"
        branches={branches}
        onReload={loadData}
        onToast={onToast}
        accentClass="border-white/15"
        badgeClass="text-white"
      />
    </div>
  );
}
