import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import multer from 'multer';
import sharp from 'sharp';
import { chmodSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DB_PATH = resolve(__dirname, 'data', 'db.json');
const UPLOADS_DIR = resolve(__dirname, 'uploads');
const PORT = process.env.PORT || 7666;
const ADMIN_PASSCODE = process.env.ADMIN_PASSCODE || 'oddissey2026';
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'oddissey-admin-session-token';
const MAX_STORAGE_BYTES = (Number(process.env.MAX_STORAGE_GB) || 3) * 1024 * 1024 * 1024; // 3 GB hard limit

if (!existsSync(UPLOADS_DIR)) {
  mkdirSync(UPLOADS_DIR, { recursive: true });
}
try {
  chmodSync(UPLOADS_DIR, 0o777);
} catch {
  // Ignore chmod errors on Windows
}

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use('/uploads', express.static(UPLOADS_DIR));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 },
});

function getStorageStats() {
  let uploadBytes = 0;
  let fileCount = 0;
  if (existsSync(UPLOADS_DIR)) {
    for (const file of readdirSync(UPLOADS_DIR)) {
      const full = resolve(UPLOADS_DIR, file);
      try {
        const st = statSync(full);
        if (st.isFile()) {
          uploadBytes += st.size;
          fileCount += 1;
        }
      } catch {
        // Ignore unreadable file
      }
    }
  }
  let dbBytes = 0;
  if (existsSync(DB_PATH)) {
    try {
      dbBytes = statSync(DB_PATH).size;
    } catch {
      dbBytes = 0;
    }
  }
  const usedBytes = uploadBytes + dbBytes;
  const usedPercent = Math.min(100, Number(((usedBytes / MAX_STORAGE_BYTES) * 100).toFixed(4)));
  return {
    usedBytes,
    limitBytes: MAX_STORAGE_BYTES,
    usedPercent,
    fileCount,
  };
}

/**
 * Physically removes an uploaded image file from backend/uploads/
 * when deleted or replaced, freeing disk space toward the 3 GB limit.
 */
function deletePhysicalUploadIfLocal(imageUrl) {
  if (!imageUrl || typeof imageUrl !== 'string') return false;
  let pathname = imageUrl.trim();
  try {
    if (pathname.startsWith('http://') || pathname.startsWith('https://')) {
      pathname = new URL(pathname).pathname;
    }
  } catch {
    return false;
  }
  if (!pathname.startsWith('/uploads/')) return false;
  const safeName = basename(pathname);
  if (!safeName) return false;
  const target = resolve(UPLOADS_DIR, safeName);
  if (!target.startsWith(UPLOADS_DIR) || !existsSync(target)) return false;
  try {
    unlinkSync(target);
    return true;
  } catch {
    return false;
  }
}

/**
 * Compress any uploaded image into WebP while preserving visual crispness
 * (never upscales and never drops quality below 76 to avoid pixelation).
 */
async function compressToWebp(inputBuffer) {
  const pipeline = sharp(inputBuffer)
    .rotate()
    .resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true });

  const qualities = [84, 80, 76];
  let best = null;
  for (const quality of qualities) {
    best = await pipeline.clone().webp({ quality, smartSubsample: true, effort: 5 }).toBuffer();
    if (best.length <= 450 * 1024) break;
  }
  return best;
}

function readDb() {
  if (!existsSync(DB_PATH)) {
    mkdirSync(dirname(DB_PATH), { recursive: true });
    writeFileSync(
      DB_PATH,
      JSON.stringify(
        {
          salon: { settings: {}, bookings: [], gallery: [], branches: [] },
          gold: { rates: {}, valuations: [], branches: [] },
          tech: { products: [], repairs: [], branches: [] },
        },
        null,
        2
      )
    );
  }
  const parsed = JSON.parse(readFileSync(DB_PATH, 'utf-8'));
  if (!parsed.salon.gallery) parsed.salon.gallery = [];
  if (!parsed.salon.branches) parsed.salon.branches = [];
  if (!parsed.tech.branches) parsed.tech.branches = [];
  return parsed;
}

function writeDb(data) {
  writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

function requireAdmin(req, res, next) {
  const token = req.headers['x-admin-token'];
  if (token !== ADMIN_TOKEN) {
    return res.status(401).json({ error: 'Unauthorized admin request' });
  }
  return next();
}

function matchesQuery(item, q, fields) {
  if (!q) return true;
  const needle = q.toLowerCase();
  return fields.some((f) => String(item[f] || '').toLowerCase().includes(needle));
}

// Health, Storage & Overview
app.get('/api/health', (_req, res) => {
  const db = readDb();
  res.json({
    ok: true,
    storage: getStorageStats(),
    counts: {
      salonBookings: db.salon.bookings.length,
      goldValuations: db.gold.valuations.length,
      goldBranches: db.gold.branches.length,
      techProducts: db.tech.products.length,
      techRepairs: db.tech.repairs.length,
    },
  });
});

app.get('/api/storage', (_req, res) => {
  res.json(getStorageStats());
});

app.post('/api/upload', requireAdmin, upload.single('image'), async (req, res) => {
  try {
    const current = getStorageStats();
    if (current.usedBytes >= MAX_STORAGE_BYTES) {
      return res.status(413).json({ error: '3 GB backend storage limit reached. Remove unused images first.' });
    }

    let rawBuffer = req.file?.buffer;
    if (!rawBuffer && req.body?.dataUrl) {
      const match = String(req.body.dataUrl).match(/^data:image\/[a-zA-Z0-9+.-]+;base64,(.+)$/);
      if (match) rawBuffer = Buffer.from(match[1], 'base64');
    }

    if (!rawBuffer) {
      return res.status(400).json({ error: 'No valid image provided' });
    }

    const webpBuffer = await compressToWebp(rawBuffer);
    if (current.usedBytes + webpBuffer.length > MAX_STORAGE_BYTES) {
      return res.status(413).json({ error: 'Upload exceeds 3 GB backend storage limit.' });
    }

    const filename = `img-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}.webp`;
    const dest = resolve(UPLOADS_DIR, filename);
    writeFileSync(dest, webpBuffer);
    try {
      chmodSync(dest, 0o666);
    } catch {
      // Ignore chmod errors on Windows
    }

    return res.status(201).json({
      ok: true,
      url: `/uploads/${filename}`,
      format: 'webp',
      bytes: webpBuffer.length,
      storage: getStorageStats(),
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Image compression failed' });
  }
});

app.delete('/api/upload', requireAdmin, (req, res) => {
  const removed = deletePhysicalUploadIfLocal(req.body?.url);
  res.json({ ok: true, removed, storage: getStorageStats() });
});

// Admin Auth
app.post('/api/auth/login', (req, res) => {
  const { passcode } = req.body || {};
  if (passcode === ADMIN_PASSCODE) {
    return res.json({ ok: true, token: ADMIN_TOKEN });
  }
  return res.status(401).json({ ok: false, error: 'Invalid admin passcode' });
});

/* ==================== SALON ROUTES ==================== */
app.get('/api/salon/settings', (_req, res) => {
  const db = readDb();
  res.json(db.salon.settings);
});

app.put('/api/salon/settings', requireAdmin, (req, res) => {
  const db = readDb();
  db.salon.settings = { ...db.salon.settings, ...req.body };
  writeDb(db);
  res.json(db.salon.settings);
});

app.get('/api/salon/bookings', (req, res) => {
  const db = readDb();
  const { status, service, date, q } = req.query;
  const list = db.salon.bookings.filter((b) => {
    if (status && status !== 'All' && b.status !== status) return false;
    if (service && service !== 'All' && b.service !== service) return false;
    if (date && b.date !== date) return false;
    return matchesQuery(b, q, ['name', 'phone', 'service']);
  });
  res.json(list);
});

app.post('/api/salon/bookings', (req, res) => {
  const db = readDb();
  const booking = {
    id: `sal-${Date.now().toString(36)}`,
    name: req.body.name || 'Guest',
    phone: req.body.phone || '',
    service: req.body.service || 'Signature Cuts',
    date: req.body.date || new Date().toISOString().slice(0, 10),
    time: req.body.time || '11:00 AM',
    status: req.body.status || 'Pending',
    createdAt: new Date().toISOString(),
  };
  db.salon.bookings.unshift(booking);
  writeDb(db);
  res.status(201).json(booking);
});

app.patch('/api/salon/bookings/:id', requireAdmin, (req, res) => {
  const db = readDb();
  const idx = db.salon.bookings.findIndex((b) => b.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Booking not found' });
  db.salon.bookings[idx] = { ...db.salon.bookings[idx], ...req.body };
  writeDb(db);
  return res.json(db.salon.bookings[idx]);
});

app.delete('/api/salon/bookings/:id', requireAdmin, (req, res) => {
  const db = readDb();
  db.salon.bookings = db.salon.bookings.filter((b) => b.id !== req.params.id);
  writeDb(db);
  res.json({ ok: true });
});

app.get('/api/salon/gallery', (_req, res) => {
  const db = readDb();
  res.json(db.salon.gallery || []);
});

app.post('/api/salon/gallery', requireAdmin, (req, res) => {
  const db = readDb();
  const item = { id: `gal-${Date.now().toString(36)}`, ...req.body };
  db.salon.gallery = [item, ...(db.salon.gallery || [])];
  writeDb(db);
  res.status(201).json(item);
});

app.patch('/api/salon/gallery/:id', requireAdmin, (req, res) => {
  const db = readDb();
  const idx = (db.salon.gallery || []).findIndex((g) => g.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Gallery item not found' });
  const prevImage = db.salon.gallery[idx].image;
  if (req.body.image && req.body.image !== prevImage) {
    deletePhysicalUploadIfLocal(prevImage);
  }
  db.salon.gallery[idx] = { ...db.salon.gallery[idx], ...req.body };
  writeDb(db);
  return res.json({ ...db.salon.gallery[idx], storage: getStorageStats() });
});

app.delete('/api/salon/gallery/:id', requireAdmin, (req, res) => {
  const db = readDb();
  const target = (db.salon.gallery || []).find((g) => g.id === req.params.id);
  if (target?.image) deletePhysicalUploadIfLocal(target.image);
  db.salon.gallery = (db.salon.gallery || []).filter((g) => g.id !== req.params.id);
  writeDb(db);
  res.json({ ok: true, storage: getStorageStats() });
});

app.get('/api/salon/branches', (_req, res) => {
  const db = readDb();
  res.json(db.salon.branches || []);
});

app.post('/api/salon/branches', requireAdmin, (req, res) => {
  const db = readDb();
  const branch = { id: `sal-br-${Date.now().toString(36)}`, ...req.body };
  db.salon.branches = [...(db.salon.branches || []), branch];
  writeDb(db);
  res.status(201).json(branch);
});

app.patch('/api/salon/branches/:id', requireAdmin, (req, res) => {
  const db = readDb();
  const idx = (db.salon.branches || []).findIndex((b) => b.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Branch not found' });
  db.salon.branches[idx] = { ...db.salon.branches[idx], ...req.body };
  writeDb(db);
  return res.json(db.salon.branches[idx]);
});

app.delete('/api/salon/branches/:id', requireAdmin, (req, res) => {
  const db = readDb();
  db.salon.branches = (db.salon.branches || []).filter((b) => b.id !== req.params.id);
  writeDb(db);
  res.json({ ok: true });
});

/* ==================== GOLD ROUTES ==================== */
const GOLD_CACHE_MS = 5 * 60 * 1000; // 5-minute cache
let goldRateCache = { fetchedAt: 0, data: null };

async function fetchLiveGoldRates(force = false) {
  const now = Date.now();
  if (!force && goldRateCache.data && now - goldRateCache.fetchedAt < GOLD_CACHE_MS) {
    return goldRateCache.data;
  }

  const lastUpdated = new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  });

  // Primary: Live Chennai retail bullion & jewellery rates (24K, 22K, 18K INR/gm)
  try {
    const grRes = await fetch('https://www.goodreturns.in/gold-rates/chennai.html', {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
      signal: AbortSignal.timeout(6000),
    });
    if (grRes.ok) {
      const html = await grRes.text();
      const parseNum = (m) => (m ? Number(m[1].replace(/,/g, '')) : 0);
      const m24 = html.match(/(?:&#x20b9;|₹)\s*([\d,]+)<\/strong>\s*per gram for 24 karat/i);
      const m22 = html.match(/(?:&#x20b9;|₹)\s*([\d,]+)<\/strong>\s*per gram for 22 karat/i);
      const m18 = html.match(/(?:&#x20b9;|₹)\s*([\d,]+)<\/strong>\s*per gram for 18 karat/i);
      const r24 = parseNum(m24);
      const r22 = parseNum(m22);
      const r18 = parseNum(m18);
      if (r24 > 1000 && r22 > 1000 && r18 > 1000) {
        const payload = {
          rate24k: r24,
          rate22k: r22,
          rate18k: r18,
          lastUpdated: `${lastUpdated} IST`,
          source: 'Live Chennai Market (INR/gm)',
        };
        goldRateCache = { fetchedAt: now, data: payload };
        return payload;
      }
    }
  } catch {
    // Fall through to international spot + Indian parity fallback
  }

  // Secondary fallback: XAU/USD + USD/INR with Indian duty/GST parity
  const [xauRes, fxRes] = await Promise.all([
    fetch('https://api.gold-api.com/price/XAU', { signal: AbortSignal.timeout(5000) }),
    fetch('https://open.er-api.com/v6/latest/USD', { signal: AbortSignal.timeout(5000) }),
  ]);
  if (!xauRes.ok || !fxRes.ok) {
    throw new Error('Live bullion feed temporarily unavailable');
  }
  const xauJson = await xauRes.json();
  const fxJson = await fxRes.json();
  const xauUsd = Number(xauJson?.price);
  const usdInr = Number(fxJson?.rates?.INR);
  if (!xauUsd || !usdInr) {
    throw new Error('Invalid bullion/FX payload');
  }

  const rate24k = Math.round(((xauUsd * usdInr) / 31.1034768) * 1.1685);
  const rate22k = Math.round(rate24k * (22 / 24));
  const rate18k = Math.round(rate24k * (18 / 24));

  const payload = {
    rate24k,
    rate22k,
    rate18k,
    xauUsd: Number(xauUsd.toFixed(2)),
    usdInr: Number(usdInr.toFixed(2)),
    lastUpdated: `${lastUpdated} IST`,
    source: 'Live India Market Estimate (XAU/USD + FX)',
  };

  goldRateCache = { fetchedAt: now, data: payload };
  return payload;
}

app.get('/api/gold/rates', async (req, res) => {
  const db = readDb();
  const force = req.query.refresh === '1';
  try {
    const live = await fetchLiveGoldRates(force);
    db.gold.rates = { ...db.gold.rates, ...live };
    writeDb(db);
    return res.json(db.gold.rates);
  } catch {
    return res.json(db.gold.rates);
  }
});

app.put('/api/gold/rates', requireAdmin, (req, res) => {
  const db = readDb();
  db.gold.rates = {
    ...db.gold.rates,
    rate24k: Number(req.body.rate24k) || db.gold.rates.rate24k,
    rate22k: Number(req.body.rate22k) || db.gold.rates.rate22k,
    rate18k: Number(req.body.rate18k) || db.gold.rates.rate18k,
    lastUpdated: req.body.lastUpdated || new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
    disclaimer: req.body.disclaimer ?? db.gold.rates.disclaimer,
  };
  writeDb(db);
  res.json(db.gold.rates);
});

app.get('/api/gold/valuations', (req, res) => {
  const db = readDb();
  const { city, service, status, q } = req.query;
  const list = db.gold.valuations.filter((v) => {
    if (city && city !== 'All' && v.city !== city) return false;
    if (service && service !== 'All' && v.service !== service) return false;
    if (status && status !== 'All' && v.status !== status) return false;
    return matchesQuery(v, q, ['name', 'phone', 'city', 'service']);
  });
  res.json(list);
});

app.post('/api/gold/valuations', (req, res) => {
  const db = readDb();
  const valuation = {
    id: `gld-${Date.now().toString(36)}`,
    name: req.body.name || 'Guest',
    phone: req.body.phone || '',
    weight: Number(req.body.weight) || 0,
    city: req.body.city || 'Mumbai',
    service: req.body.service || 'Sell Old Gold',
    status: 'New',
    createdAt: new Date().toISOString(),
  };
  db.gold.valuations.unshift(valuation);
  writeDb(db);
  res.status(201).json(valuation);
});

app.patch('/api/gold/valuations/:id', requireAdmin, (req, res) => {
  const db = readDb();
  const idx = db.gold.valuations.findIndex((v) => v.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Valuation not found' });
  db.gold.valuations[idx] = { ...db.gold.valuations[idx], ...req.body };
  writeDb(db);
  return res.json(db.gold.valuations[idx]);
});

app.delete('/api/gold/valuations/:id', requireAdmin, (req, res) => {
  const db = readDb();
  db.gold.valuations = db.gold.valuations.filter((v) => v.id !== req.params.id);
  writeDb(db);
  res.json({ ok: true });
});

app.get('/api/gold/branches', (_req, res) => {
  const db = readDb();
  res.json(db.gold.branches);
});

app.post('/api/gold/branches', requireAdmin, (req, res) => {
  const db = readDb();
  const branch = {
    id: `br-${Date.now().toString(36)}`,
    city: req.body.city || 'Mumbai',
    name: req.body.name || 'Oddissey Branch',
    address: req.body.address || '',
    phone: req.body.phone || '',
    hours: req.body.hours || 'Mon – Sun: 10:00 AM – 8:00 PM',
    mapUrl: req.body.mapUrl || '',
  };
  db.gold.branches.push(branch);
  writeDb(db);
  res.status(201).json(branch);
});

app.patch('/api/gold/branches/:id', requireAdmin, (req, res) => {
  const db = readDb();
  const idx = (db.gold.branches || []).findIndex((b) => b.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Branch not found' });
  db.gold.branches[idx] = { ...db.gold.branches[idx], ...req.body };
  writeDb(db);
  return res.json(db.gold.branches[idx]);
});

app.delete('/api/gold/branches/:id', requireAdmin, (req, res) => {
  const db = readDb();
  db.gold.branches = db.gold.branches.filter((b) => b.id !== req.params.id);
  writeDb(db);
  res.json({ ok: true });
});

/* ==================== TECH ROUTES ==================== */
app.get('/api/tech/products', (req, res) => {
  const db = readDb();
  const { category, inStock, q } = req.query;
  const list = db.tech.products.filter((p) => {
    if (category && category !== 'All' && p.category !== category) return false;
    if (inStock === 'true' && !p.inStock) return false;
    if (inStock === 'false' && p.inStock) return false;
    return matchesQuery(p, q, ['name', 'sku', 'brand', 'spec', 'category']);
  });
  res.json(list);
});

app.post('/api/tech/products', requireAdmin, (req, res) => {
  const db = readDb();
  const product = {
    id: `prd-${Date.now().toString(36)}`,
    sku: req.body.sku || `OD-${Math.floor(1000 + Math.random() * 9000)}`,
    category: req.body.category || 'Electronic Items',
    name: req.body.name || 'New Product',
    brand: req.body.brand || 'Oddissey Tech',
    spec: req.body.spec || '',
    priceValue: Number(req.body.priceValue) || 0,
    image: req.body.image || '',
    warranty: req.body.warranty || '1-Year Warranty',
    badge: req.body.badge || 'New',
    inStock: req.body.inStock !== false,
  };
  db.tech.products.unshift(product);
  writeDb(db);
  res.status(201).json(product);
});

app.patch('/api/tech/products/:id', requireAdmin, (req, res) => {
  const db = readDb();
  const idx = db.tech.products.findIndex((p) => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Product not found' });
  const prevImage = db.tech.products[idx].image;
  if (req.body.image && req.body.image !== prevImage) {
    deletePhysicalUploadIfLocal(prevImage);
  }
  db.tech.products[idx] = {
    ...db.tech.products[idx],
    ...req.body,
    priceValue: req.body.priceValue !== undefined ? Number(req.body.priceValue) : db.tech.products[idx].priceValue,
  };
  writeDb(db);
  return res.json({ ...db.tech.products[idx], storage: getStorageStats() });
});

app.delete('/api/tech/products/:id', requireAdmin, (req, res) => {
  const db = readDb();
  const target = db.tech.products.find((p) => p.id === req.params.id);
  if (target?.image) deletePhysicalUploadIfLocal(target.image);
  db.tech.products = db.tech.products.filter((p) => p.id !== req.params.id);
  writeDb(db);
  res.json({ ok: true, storage: getStorageStats() });
});

app.get('/api/tech/repairs', (req, res) => {
  const db = readDb();
  const { brand, status, q } = req.query;
  const list = db.tech.repairs.filter((r) => {
    if (brand && brand !== 'All' && r.brand !== brand) return false;
    if (status && status !== 'All' && r.status !== status) return false;
    return matchesQuery(r, q, ['name', 'phone', 'brand', 'device', 'service', 'issue']);
  });
  res.json(list);
});

app.post('/api/tech/repairs', (req, res) => {
  const db = readDb();
  const repair = {
    id: `rep-${Date.now().toString(36)}`,
    name: req.body.name || 'Customer',
    phone: req.body.phone || '',
    brand: req.body.brand || 'Laptop',
    device: req.body.device || 'Laptop',
    service: req.body.service || 'Diagnostics',
    issue: req.body.issue || '',
    status: 'Received',
    estimate: req.body.estimate || 'Pending',
    createdAt: new Date().toISOString(),
  };
  db.tech.repairs.unshift(repair);
  writeDb(db);
  res.status(201).json(repair);
});

app.patch('/api/tech/repairs/:id', requireAdmin, (req, res) => {
  const db = readDb();
  const idx = db.tech.repairs.findIndex((r) => r.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Repair ticket not found' });
  db.tech.repairs[idx] = { ...db.tech.repairs[idx], ...req.body };
  writeDb(db);
  return res.json(db.tech.repairs[idx]);
});

app.delete('/api/tech/repairs/:id', requireAdmin, (req, res) => {
  const db = readDb();
  db.tech.repairs = db.tech.repairs.filter((r) => r.id !== req.params.id);
  writeDb(db);
  res.json({ ok: true });
});

app.get('/api/tech/branches', (_req, res) => {
  const db = readDb();
  res.json(db.tech.branches || []);
});

app.post('/api/tech/branches', requireAdmin, (req, res) => {
  const db = readDb();
  const branch = { id: `tech-br-${Date.now().toString(36)}`, ...req.body };
  db.tech.branches = [...(db.tech.branches || []), branch];
  writeDb(db);
  res.status(201).json(branch);
});

app.patch('/api/tech/branches/:id', requireAdmin, (req, res) => {
  const db = readDb();
  const idx = (db.tech.branches || []).findIndex((b) => b.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Branch not found' });
  db.tech.branches[idx] = { ...db.tech.branches[idx], ...req.body };
  writeDb(db);
  return res.json(db.tech.branches[idx]);
});

app.delete('/api/tech/branches/:id', requireAdmin, (req, res) => {
  const db = readDb();
  db.tech.branches = (db.tech.branches || []).filter((b) => b.id !== req.params.id);
  writeDb(db);
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`ODDISSEY unified backend running on http://localhost:${PORT}`);
});
