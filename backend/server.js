import cors from 'cors';
import express from 'express';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DB_PATH = resolve(__dirname, 'data', 'db.json');
const PORT = process.env.PORT || 5000;
const ADMIN_PASSCODE = process.env.ADMIN_PASSCODE || 'oddissey2026';
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'oddissey-admin-session-token';

const app = express();
app.use(cors());
app.use(express.json());

function readDb() {
  if (!existsSync(DB_PATH)) {
    mkdirSync(dirname(DB_PATH), { recursive: true });
    writeFileSync(DB_PATH, JSON.stringify({ salon: { settings: {}, bookings: [] }, gold: { rates: {}, valuations: [], branches: [] }, tech: { products: [], repairs: [] } }, null, 2));
  }
  return JSON.parse(readFileSync(DB_PATH, 'utf-8'));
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

// Health & Overview
app.get('/api/health', (_req, res) => {
  const db = readDb();
  res.json({
    ok: true,
    counts: {
      salonBookings: db.salon.bookings.length,
      goldValuations: db.gold.valuations.length,
      goldBranches: db.gold.branches.length,
      techProducts: db.tech.products.length,
      techRepairs: db.tech.repairs.length,
    },
  });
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

/* ==================== GOLD ROUTES ==================== */
app.get('/api/gold/rates', (_req, res) => {
  const db = readDb();
  res.json(db.gold.rates);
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
  };
  db.gold.branches.push(branch);
  writeDb(db);
  res.status(201).json(branch);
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
  db.tech.products[idx] = {
    ...db.tech.products[idx],
    ...req.body,
    priceValue: req.body.priceValue !== undefined ? Number(req.body.priceValue) : db.tech.products[idx].priceValue,
  };
  writeDb(db);
  return res.json(db.tech.products[idx]);
});

app.delete('/api/tech/products/:id', requireAdmin, (req, res) => {
  const db = readDb();
  db.tech.products = db.tech.products.filter((p) => p.id !== req.params.id);
  writeDb(db);
  res.json({ ok: true });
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

app.listen(PORT, () => {
  console.log(`ODDISSEY unified backend running on http://localhost:${PORT}`);
});
