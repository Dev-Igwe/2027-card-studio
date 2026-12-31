const fs = require("fs");
const path = require("path");

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function cleanText(val, fallback, maxLen) {
  const s = String(val || "").replace(/[\r\n]+/g, " ").trim().slice(0, maxLen);
  return s || fallback;
}

module.exports = async (req, res) => {
  try {
    const host = req.headers.host || "2027-card-studio.vercel.app";
    const protocol = host.includes("localhost") ? "http" : "https";
    const url = new URL(req.url, `${protocol}://${host}`);

    // Load index.html from disk (falls back to fetching the static file if needed)
    let html;
    try {
      html = fs.readFileSync(path.join(process.cwd(), "index.html"), "utf8");
    } catch {
      const r = await fetch(`${protocol}://${host}/index.html`);
      html = await r.text();
    }

    const hasCard = url.searchParams.has("card") || url.searchParams.has("to") || url.searchParams.has("fr");
    if (hasCard) {
      const to = cleanText(url.searchParams.get("to"), "You", 40);
      const from = cleanText(url.searchParams.get("fr"), "A Friend", 40);
      const year = cleanText(url.searchParams.get("y"), "2027", 6);

      const title = escapeHtml(`🎁 ${from} sent a ${year} card for ${to}!`);
      const desc = escapeHtml(
        "Tap to open your animated New Year card, pop the balloons, and read your wish."
      );
      const fullUrl = escapeHtml(`${protocol}://${host}/${url.search}`);

      html = html
        .replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`)
        .replace(
          /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
          `<meta property="og:title" content="${title}" />`
        )
        .replace(
          /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
          `<meta property="og:description" content="${desc}" />`
        )
        .replace(
          /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
          `<meta property="og:url" content="${fullUrl}" />`
        )
        .replace(
          /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
          `<meta name="twitter:title" content="${title}" />`
        )
        .replace(
          /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
          `<meta name="twitter:description" content="${desc}" />`
        );
    }

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=600");
    res.status(200).send(html);
  } catch (err) {
    res.status(500).send("Error loading card preview.");
  }
};
