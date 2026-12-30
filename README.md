# oddissey

ODDISSEY Group web suite — Cinematic Brand Intro & Gateway (`oddissey-intro`), Men's Luxury Grooming (`salon`), Precious Metals Exchange (`gold`), Electronics Store & Laptop Repair (`tech`), Unified Admin Dashboard (`admin`), and Express REST Backend (`backend`).

## Unified Admin & Backend

- **Backend API**: `cd backend && npm start` (runs on `http://localhost:5000`, persistent JSON database in `backend/data/db.json`).
- **Admin Dashboard**: Available at `/admin/` on Netlify (or `cd admin && npm run dev` locally). Demo passcode: `oddissey2026`.
- **Environment Variable**: Set `VITE_API_URL` in Netlify to your deployed backend URL (defaults to `http://localhost:5000` locally).

## Netlify Deployment

1. Connect this GitHub repository (`K-Loop/oddissey`) to Netlify.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Routes: `/` (Intro Gateway), `/salon/`, `/gold/`, `/tech/`, `/admin/`.
