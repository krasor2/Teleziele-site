export default async (req, context) => {
  const url = new URL(req.url);
  const q = url.searchParams.get('q') || '';
  if(!q) return new Response(JSON.stringify({ results: [] }), { headers: { 'content-type': 'application/json' } });

  const apiUrl = new URL('https://api.openverse.org/v1/images/');
  apiUrl.searchParams.set('q', q);
  apiUrl.searchParams.set('license_type', 'all'); // CC licenses
  apiUrl.searchParams.set('page_size', '8');
  apiUrl.searchParams.set('detail', 'false');

  const r = await fetch(apiUrl, { headers: { 'accept': 'application/json' } });
  if(!r.ok){
    return new Response(JSON.stringify({ results: [], error: 'Openverse error' }), { status: 502, headers: { 'content-type': 'application/json' } });
  }
  const data = await r.json();
  const results = (data.results || []).map(x => ({
    title: x.title,
    url: x.url,
    image: x.url, // direct page url (many hosts), fallback to thumbnail
    thumbnail: x.thumbnail || x.url,
    license: `${x.license} ${x.license_version || ''}`.trim(),
    source: x.source
  }));
  return new Response(JSON.stringify({ results }), { headers: { 'content-type': 'application/json' } });
};