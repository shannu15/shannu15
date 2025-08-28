export async function GET() {
  const base = "https://example.com";
  const urls = ["/", "#about", "#projects", "#experience", "#contact"].map(
    (u) => `${base}/${u}`.replace(/\/#/, "/")
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls
    .map((u) => `<url><loc>${u}</loc></url>`) 
    .join("")}</urlset>`;
  return new Response(xml, { headers: { "content-type": "application/xml" } });
}

