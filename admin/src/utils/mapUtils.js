export function extractMapQuery(mapUrl = '', fallbackAddress = '') {
  const raw = String(mapUrl || '').trim();
  if (!raw) return String(fallbackAddress || '').trim();

  // Direct "lat, lng" string
  const rawCoords = raw.match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
  if (rawCoords) return `${rawCoords[1]},${rawCoords[2]}`;

  // @lat,lng in Google Maps URL
  const atCoords = raw.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
  if (atCoords) return `${atCoords[1]},${atCoords[2]}`;

  // !3dlat!4dlng in Google Maps URL
  const bangCoords = raw.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/);
  if (bangCoords) return `${bangCoords[1]},${bangCoords[2]}`;

  // ?q= or ?query= or ?ll=
  try {
    const parsed = new URL(raw);
    const qParam = parsed.searchParams.get('q') || parsed.searchParams.get('query') || parsed.searchParams.get('ll');
    if (qParam) return qParam;
    const placeMatch = parsed.pathname.match(/\/place\/([^/]+)/);
    if (placeMatch) return decodeURIComponent(placeMatch[1].replace(/\+/g, ' '));
  } catch {
    // Not a valid URL; treat as search query
    return raw;
  }

  return String(fallbackAddress || raw).trim();
}

export function getGoogleMapsEmbedUrl(mapUrl = '', fallbackAddress = '') {
  const query = extractMapQuery(mapUrl, fallbackAddress);
  if (!query) return '';
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=15&output=embed`;
}

export function getDirectMapUrl(mapUrl = '', fallbackAddress = '') {
  const raw = String(mapUrl || '').trim();
  if (raw.startsWith('http://') || raw.startsWith('https://')) return raw;
  const query = extractMapQuery(raw, fallbackAddress);
  return `https://maps.google.com/?q=${encodeURIComponent(query)}`;
}
