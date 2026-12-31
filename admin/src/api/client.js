const STORAGE_KEY = 'oddissey_admin_demo_db_v1';
const ADMIN_PASSCODE = 'oddissey2026';
const ADMIN_TOKEN = 'oddissey-demo-session-token';

const INITIAL_DB = {
  salon: {
    settings: {
      brandName: 'Oddissey Salon',
      tagline: 'Style. Craft. Legacy.',
      phone: '+1 (555) 019-2834',
      whatsapp: '15550192834',
      address: '428 Atelier Avenue, Mayfair District',
      hours: 'Tue - Sun: 10:00 AM - 8:00 PM',
    },
    gallery: [
      {
        id: 'gal-1',
        title: 'Skin Fade & Taper',
        category: 'Signature Haircuts',
        image: 'https://images.pexels.com/photos/12074386/pexels-photo-12074386.jpeg?auto=compress&cs=tinysrgb&w=600',
      },
      {
        id: 'gal-2',
        title: 'Precision Beard Sculpt',
        category: 'Beard Artistry',
        image: 'https://images.pexels.com/photos/3998417/pexels-photo-3998417.jpeg?auto=compress&cs=tinysrgb&w=600',
      },
      {
        id: 'gal-3',
        title: 'Straight-Razor Shave',
        category: 'Hot-Towel Ritual',
        image: 'https://images.pexels.com/photos/1319461/pexels-photo-1319461.jpeg?auto=compress&cs=tinysrgb&w=600',
      },
    ],
    bookings: [
      {
        id: 'sal-101',
        name: 'Arjun Kapoor',
        phone: '+91 98765 11223',
        service: 'Signature Cuts',
        date: '2026-12-30',
        time: '11:00 AM',
        status: 'Confirmed',
      },
      {
        id: 'sal-102',
        name: 'Vikram Singh',
        phone: '+91 98201 44556',
        service: 'Hot-Towel Shave',
        date: '2026-12-30',
        time: '2:30 PM',
        status: 'Pending',
      },
      {
        id: 'sal-103',
        name: 'Rohan Malhotra',
        phone: '+91 98111 77889',
        service: 'Beard Sculpting',
        date: '2026-12-31',
        time: '4:30 PM',
        status: 'Completed',
      },
    ],
    branches: [
      {
        id: 'sal-br-1',
        city: 'Mumbai',
        name: 'Oddissey Salon — Bandra West',
        address: '16th Road, Pali Hill, Bandra West, Mumbai 400050',
        phone: '+91 98765 01001',
        hours: 'Tue - Sun: 10:00 AM - 8:00 PM',
        mapUrl: 'https://maps.google.com/?q=19.0607,72.8362',
      },
      {
        id: 'sal-br-2',
        city: 'Bengaluru',
        name: 'Oddissey Salon — Indiranagar',
        address: '100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
        phone: '+91 98765 01002',
        hours: 'Tue - Sun: 10:00 AM - 8:00 PM',
        mapUrl: 'https://maps.google.com/?q=12.9784,77.6408',
      },
    ],
  },
  gold: {
    rates: {
      rate24k: 7420,
      rate22k: 6800,
      rate18k: 5565,
      lastUpdated: 'Today, 10:30 AM IST (Demo)',
    },
    valuations: [
      {
        id: 'gld-201',
        name: 'Priya Sharma',
        phone: '+91 98765 43210',
        weight: 32,
        city: 'Mumbai',
        service: 'Sell Old Gold',
        status: 'New',
      },
      {
        id: 'gld-202',
        name: 'Rohit Mehta',
        phone: '+91 98450 99887',
        weight: 55,
        city: 'Delhi NCR',
        service: 'Release Pledged Gold',
        status: 'Contacted',
      },
      {
        id: 'gld-203',
        name: 'Anitha Krishnan',
        phone: '+91 97400 12345',
        weight: 18,
        city: 'Bengaluru',
        service: 'Gold Coins & Bars',
        status: 'Completed',
      },
    ],
    branches: [
      {
        id: 'mumbai',
        city: 'Mumbai',
        name: 'Oddissey Flagship — Bandra Kurla Complex',
        address: 'Suite 402, Crest Tower, G Block BKC, Mumbai 400051',
        phone: '+91 98765 43210',
        hours: 'Mon - Sun: 10:00 AM - 8:00 PM',
        mapUrl: 'https://maps.google.com/?q=19.0653,72.8682',
      },
      {
        id: 'delhi',
        city: 'Delhi NCR',
        name: 'Oddissey Private Lounge — Connaught Place',
        address: '14 Inner Circle, Block B, Connaught Place, New Delhi 110001',
        phone: '+91 98765 43211',
        hours: 'Mon - Sun: 10:00 AM - 8:00 PM',
        mapUrl: 'https://maps.google.com/?q=28.6315,77.2167',
      },
      {
        id: 'bengaluru',
        city: 'Bengaluru',
        name: 'Oddissey Exchange — Indiranagar',
        address: '72, 100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
        phone: '+91 98765 43212',
        hours: 'Mon - Sun: 10:00 AM - 8:00 PM',
        mapUrl: 'https://maps.google.com/?q=12.9784,77.6408',
      },
    ],
  },
  tech: {
    products: [
      {
        id: 'ae-tv-32',
        sku: 'AE-TV-32',
        category: 'AE Smart TVs',
        name: 'AE 32" HD Ready Smart LED TV',
        brand: 'AE',
        spec: '32-Inch • Bezel-Less HD • Dual 20W Speakers • HDMI/USB',
        priceValue: 13990,
        image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=600&q=80',
        inStock: true,
      },
      {
        id: 'ae-tv-43',
        sku: 'AE-TV-43',
        category: 'AE Smart TVs',
        name: 'AE 43" 4K UHD Google Smart TV',
        brand: 'AE',
        spec: '43-Inch • HDR10+ • 40W Dolby Atmos • Voice Remote',
        priceValue: 26490,
        image: 'https://images.unsplash.com/photo-1601944179066-29786cb9d32a?auto=format&fit=crop&w=600&q=80',
        inStock: true,
      },
      {
        id: 'ae-tv-50',
        sku: 'AE-TV-50',
        category: 'AE Smart TVs',
        name: 'AE 50" 4K QLED Pro Smart TV',
        brand: 'AE',
        spec: '50-Inch • Quantum Dot Color • MEMC • HDMI 2.1',
        priceValue: 38990,
        image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=600&q=80',
        inStock: true,
      },
      {
        id: 'ae-tv-55',
        sku: 'AE-TV-55',
        category: 'AE Smart TVs',
        name: 'AE 55" 4K OLED Cinema Smart TV',
        brand: 'AE',
        spec: '55-Inch • 120Hz Dolby Vision • Ultra-Slim Bezel',
        priceValue: 64990,
        image: 'https://images.unsplash.com/photo-1601944179066-29786cb9d32a?auto=format&fit=crop&w=600&q=80',
        inStock: true,
      },
      {
        id: 'ae-tv-65',
        sku: 'AE-TV-65',
        category: 'AE Smart TVs',
        name: 'AE 65" 4K Mini-LED Theater TV',
        brand: 'AE',
        spec: '65-Inch • 144Hz VRR • Local Dimming • eARC',
        priceValue: 88990,
        image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=600&q=80',
        inStock: true,
      },
      {
        id: 'ae-tv-75',
        sku: 'AE-TV-75',
        category: 'AE Smart TVs',
        name: 'AE 75" 4K Cinema Wall Smart TV',
        brand: 'AE',
        spec: '75-Inch • Frameless Cinema Display • 60W Soundbar Array',
        priceValue: 124990,
        image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=600&q=80',
        inStock: true,
      },
      {
        id: 'cab-obsidian',
        sku: 'OD-CB-01',
        category: 'PC Cabinets',
        name: 'Obsidian ATX Tempered Glass Cabinet',
        brand: 'Oddissey Rig',
        spec: 'Dual-Chamber • 4x ARGB PWM Fans • USB-C Front I/O',
        priceValue: 6490,
        image: 'https://images.unsplash.com/photo-1544828331-d08fa666d9c2?auto=format&fit=crop&w=400&q=80',
        inStock: true,
      },
      {
        id: 'spk-studio',
        sku: 'OD-SP-01',
        category: 'Speakers',
        name: 'Studio Reference 2.0 Monitor Speakers',
        brand: 'Oddissey Acoustics',
        spec: '120W RMS • Bluetooth 5.3 • Optical & TRS Inputs',
        priceValue: 14990,
        image: 'https://images.unsplash.com/photo-1634003311900-794c2288355e?auto=format&fit=crop&w=600&q=80',
        inStock: true,
      },
      {
        id: 'woo-12',
        sku: 'OD-WF-12',
        category: 'Woofers',
        name: '12" Active Sub-Bass Woofer 400W',
        brand: 'Oddissey Acoustics',
        spec: '400W Peak • Long-Throw Driver • Phase & Crossover Control',
        priceValue: 16490,
        image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=600&q=80',
        inStock: true,
      },
      {
        id: 'elec-monitor',
        sku: 'OD-EL-01',
        category: 'Electronic Items',
        name: '27" QHD 165Hz IPS Creator Monitor',
        brand: 'Oddissey Display',
        spec: '99% sRGB • Height-Adjustable Stand • 1ms',
        priceValue: 18990,
        image: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=400&q=80',
        inStock: true,
      },
    ],
    repairs: [
      {
        id: 'rep-301',
        name: 'Sneha Reddy',
        phone: '+91 98801 55667',
        brand: 'Apple MacBook',
        device: 'MacBook Pro 14 M2',
        service: 'Motherboard & Chip-Level Fix',
        issue: 'No power after accidental coffee spill',
        status: 'In Repair',
      },
      {
        id: 'rep-302',
        name: 'Rahul Verma',
        phone: '+91 99100 33445',
        brand: 'Dell XPS / Inspiron',
        device: 'Dell XPS 15 9520',
        service: 'Screen & Display Replacement',
        issue: 'Cracked OLED panel corner',
        status: 'Received',
      },
    ],
    branches: [
      {
        id: 'tech-br-1',
        city: 'Bengaluru',
        name: 'Oddissey Tech Lab & Store — Koramangala',
        address: '80 Feet Road, 4th Block Koramangala, Bengaluru 560034',
        phone: '+91 98765 02001',
        hours: 'Mon - Sun: 10:00 AM - 8:30 PM',
        mapUrl: 'https://maps.google.com/?q=12.9352,77.6245',
      },
      {
        id: 'tech-br-2',
        city: 'Hyderabad',
        name: 'Oddissey Tech Hub — Madhapur',
        address: 'Hitech City Main Road, Madhapur, Hyderabad 500081',
        phone: '+91 98765 02002',
        hours: 'Mon - Sun: 10:00 AM - 8:30 PM',
        mapUrl: 'https://maps.google.com/?q=17.4483,78.3915',
      },
    ],
  },
};

function readDb() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DB));
      return structuredClone(INITIAL_DB);
    }
    const parsed = JSON.parse(raw);
    if (!parsed.salon.branches) parsed.salon.branches = structuredClone(INITIAL_DB.salon.branches);
    if (!parsed.tech.branches) parsed.tech.branches = structuredClone(INITIAL_DB.tech.branches);
    return parsed;
  } catch {
    return structuredClone(INITIAL_DB);
  }
}

function writeDb(db) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    window.dispatchEvent(new Event('oddissey-storage-updated'));
  } catch {
    // Ignore storage quota restrictions
  }
}

const MAX_STORAGE_BYTES = 3 * 1024 * 1024 * 1024; // 3 GB

function getLocalStorageStats() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || '';
    const usedBytes = new Blob([raw]).size;
    return {
      usedBytes,
      limitBytes: MAX_STORAGE_BYTES,
      usedPercent: Math.min(100, Number(((usedBytes / MAX_STORAGE_BYTES) * 100).toFixed(5))),
    };
  } catch {
    return { usedBytes: 0, limitBytes: MAX_STORAGE_BYTES, usedPercent: 0 };
  }
}

function matchesQuery(item, q, fields) {
  if (!q) return true;
  const needle = q.toLowerCase();
  return fields.some((f) => String(item[f] || '').toLowerCase().includes(needle));
}

export async function apiRequest(path, { method = 'GET', body } = {}) {
  const [pathname, queryStr = ''] = path.split('?');
  const params = new URLSearchParams(queryStr);
  const db = readDb();

  if (pathname === '/api/health') {
    return {
      ok: true,
      storage: getLocalStorageStats(),
      counts: {
        salonBookings: db.salon.bookings.length,
        goldValuations: db.gold.valuations.length,
        goldBranches: db.gold.branches.length,
        techProducts: db.tech.products.length,
        techRepairs: db.tech.repairs.length,
      },
    };
  }

  if (pathname === '/api/storage') {
    return getLocalStorageStats();
  }

  if (pathname === '/api/auth/login' && method === 'POST') {
    if (body?.passcode === ADMIN_PASSCODE) {
      return { ok: true, token: ADMIN_TOKEN };
    }
    throw new Error('Invalid passcode (use oddissey2026)');
  }

  if (pathname === '/api/salon/gallery') {
    if (method === 'POST') {
      const item = { id: `gal-${Date.now().toString(36)}`, ...body };
      db.salon.gallery = [item, ...(db.salon.gallery || [])];
      writeDb(db);
      return item;
    }
    return db.salon.gallery || [];
  }

  if (pathname.startsWith('/api/salon/gallery/')) {
    const id = pathname.split('/').pop();
    if (method === 'PATCH') {
      db.salon.gallery = (db.salon.gallery || []).map((g) => (g.id === id ? { ...g, ...body } : g));
      writeDb(db);
      return { ok: true };
    }
    if (method === 'DELETE') {
      db.salon.gallery = (db.salon.gallery || []).filter((g) => g.id !== id);
      writeDb(db);
      return { ok: true };
    }
  }

  // SALON
  if (pathname === '/api/salon/settings') {
    if (method === 'PUT') {
      db.salon.settings = { ...db.salon.settings, ...body };
      writeDb(db);
    }
    return db.salon.settings;
  }

  if (pathname === '/api/salon/bookings') {
    if (method === 'POST') {
      const item = {
        id: `sal-${Date.now().toString(36)}`,
        name: body?.name || 'Guest',
        phone: body?.phone || '',
        service: body?.service || 'Signature Cuts',
        date: body?.date || new Date().toISOString().slice(0, 10),
        time: body?.time || '11:00 AM',
        status: body?.status || 'Confirmed',
      };
      db.salon.bookings.unshift(item);
      writeDb(db);
      return item;
    }
    const status = params.get('status');
    const service = params.get('service');
    const date = params.get('date');
    const q = params.get('q');
    return db.salon.bookings.filter((b) => {
      if (status && status !== 'All' && b.status !== status) return false;
      if (service && service !== 'All' && b.service !== service) return false;
      if (date && b.date !== date) return false;
      return matchesQuery(b, q, ['name', 'phone', 'service']);
    });
  }

  if (pathname.startsWith('/api/salon/bookings/')) {
    const id = pathname.split('/').pop();
    if (method === 'PATCH') {
      db.salon.bookings = db.salon.bookings.map((b) => (b.id === id ? { ...b, ...body } : b));
      writeDb(db);
      return { ok: true };
    }
    if (method === 'DELETE') {
      db.salon.bookings = db.salon.bookings.filter((b) => b.id !== id);
      writeDb(db);
      return { ok: true };
    }
  }

  if (pathname === '/api/salon/branches') {
    if (method === 'POST') {
      const branch = { id: `sal-br-${Date.now().toString(36)}`, ...body };
      db.salon.branches = [...(db.salon.branches || []), branch];
      writeDb(db);
      return branch;
    }
    return db.salon.branches || [];
  }

  if (pathname.startsWith('/api/salon/branches/')) {
    const id = pathname.split('/').pop();
    if (method === 'PATCH') {
      db.salon.branches = (db.salon.branches || []).map((b) => (b.id === id ? { ...b, ...body } : b));
      writeDb(db);
      return { ok: true };
    }
    if (method === 'DELETE') {
      db.salon.branches = (db.salon.branches || []).filter((b) => b.id !== id);
      writeDb(db);
      return { ok: true };
    }
  }

  // GOLD
  if (pathname === '/api/gold/rates') {
    if (method === 'PUT') {
      db.gold.rates = { ...db.gold.rates, ...body };
      writeDb(db);
    }
    return db.gold.rates;
  }

  if (pathname === '/api/gold/valuations') {
    const city = params.get('city');
    const service = params.get('service');
    const status = params.get('status');
    const q = params.get('q');
    return db.gold.valuations.filter((v) => {
      if (city && city !== 'All' && v.city !== city) return false;
      if (service && service !== 'All' && v.service !== service) return false;
      if (status && status !== 'All' && v.status !== status) return false;
      return matchesQuery(v, q, ['name', 'phone', 'city', 'service']);
    });
  }

  if (pathname.startsWith('/api/gold/valuations/')) {
    const id = pathname.split('/').pop();
    if (method === 'PATCH') {
      db.gold.valuations = db.gold.valuations.map((v) => (v.id === id ? { ...v, ...body } : v));
      writeDb(db);
      return { ok: true };
    }
    if (method === 'DELETE') {
      db.gold.valuations = db.gold.valuations.filter((v) => v.id !== id);
      writeDb(db);
      return { ok: true };
    }
  }

  if (pathname === '/api/gold/branches') {
    if (method === 'POST') {
      const branch = { id: `br-${Date.now().toString(36)}`, ...body };
      db.gold.branches.push(branch);
      writeDb(db);
      return branch;
    }
    return db.gold.branches;
  }

  if (pathname.startsWith('/api/gold/branches/')) {
    const id = pathname.split('/').pop();
    if (method === 'PATCH') {
      db.gold.branches = db.gold.branches.map((b) => (b.id === id ? { ...b, ...body } : b));
      writeDb(db);
      return { ok: true };
    }
    if (method === 'DELETE') {
      db.gold.branches = db.gold.branches.filter((b) => b.id !== id);
      writeDb(db);
      return { ok: true };
    }
  }

  // TECH
  if (pathname === '/api/tech/products') {
    if (method === 'POST') {
      const product = {
        id: `prd-${Date.now().toString(36)}`,
        sku: body?.sku || `OD-${Math.floor(1000 + Math.random() * 9000)}`,
        inStock: true,
        ...body,
      };
      db.tech.products.unshift(product);
      writeDb(db);
      return product;
    }
    const category = params.get('category');
    const inStock = params.get('inStock');
    const q = params.get('q');
    return db.tech.products.filter((p) => {
      if (category && category !== 'All' && p.category !== category) return false;
      if (inStock === 'true' && !p.inStock) return false;
      if (inStock === 'false' && p.inStock) return false;
      return matchesQuery(p, q, ['name', 'sku', 'brand', 'spec', 'category']);
    });
  }

  if (pathname.startsWith('/api/tech/products/')) {
    const id = pathname.split('/').pop();
    if (method === 'PATCH') {
      db.tech.products = db.tech.products.map((p) => (p.id === id ? { ...p, ...body } : p));
      writeDb(db);
      return { ok: true };
    }
    if (method === 'DELETE') {
      db.tech.products = db.tech.products.filter((p) => p.id !== id);
      writeDb(db);
      return { ok: true };
    }
  }

  if (pathname === '/api/tech/repairs') {
    const brand = params.get('brand');
    const status = params.get('status');
    const q = params.get('q');
    return db.tech.repairs.filter((r) => {
      if (brand && brand !== 'All' && r.brand !== brand) return false;
      if (status && status !== 'All' && r.status !== status) return false;
      return matchesQuery(r, q, ['name', 'phone', 'brand', 'device', 'service', 'issue']);
    });
  }

  if (pathname.startsWith('/api/tech/repairs/')) {
    const id = pathname.split('/').pop();
    if (method === 'PATCH') {
      db.tech.repairs = db.tech.repairs.map((r) => (r.id === id ? { ...r, ...body } : r));
      writeDb(db);
      return { ok: true };
    }
    if (method === 'DELETE') {
      db.tech.repairs = db.tech.repairs.filter((r) => r.id !== id);
      writeDb(db);
      return { ok: true };
    }
  }

  if (pathname === '/api/tech/branches') {
    if (method === 'POST') {
      const branch = { id: `tech-br-${Date.now().toString(36)}`, ...body };
      db.tech.branches = [...(db.tech.branches || []), branch];
      writeDb(db);
      return branch;
    }
    return db.tech.branches || [];
  }

  if (pathname.startsWith('/api/tech/branches/')) {
    const id = pathname.split('/').pop();
    if (method === 'PATCH') {
      db.tech.branches = (db.tech.branches || []).map((b) => (b.id === id ? { ...b, ...body } : b));
      writeDb(db);
      return { ok: true };
    }
    if (method === 'DELETE') {
      db.tech.branches = (db.tech.branches || []).filter((b) => b.id !== id);
      writeDb(db);
      return { ok: true };
    }
  }

  return {};
}
