/**
 * DOČASNÉ POZASTAVENIE WEBU — žije len na vetve `pozastavenie`.
 *
 * Kým je tento súbor v nasadenej verzii, každá adresa (stránky, API, sitemap,
 * robots.txt) vráti neutrálnu stránku „Stránka je dočasne nedostupná.“
 * Zámerne bez dôvodu, bez mien a bez kontaktu.
 *
 * Stav 503 + Retry-After: Google tak vie, že výpadok je dočasný, a nemaže
 * stránky z indexu hneď (pri výpadku dlhšom ako pár týždňov už áno).
 * `no-store`, aby CDN po obnovení nedržala starú odpoveď.
 *
 * Obnovenie webu: zmazať tento súbor (alebo `git revert` commitu, ktorý ho
 * pridal na main) a nasadiť. Nič iné sa nemenilo.
 */
const stranka = `<!doctype html>
<html lang="sk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Stránka je dočasne nedostupná</title>
<style>
  html, body { height: 100%; margin: 0; }
  body {
    display: grid; place-items: center; padding: 24px; box-sizing: border-box;
    background: #f5f5f4; color: #292524;
    font: 18px/1.5 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    text-align: center;
  }
  h1 { font-size: 1.5rem; font-weight: 600; margin: 0; }
</style>
</head>
<body>
<h1>Stránka je dočasne nedostupná.</h1>
</body>
</html>`;

export function proxy() {
  return new Response(stranka, {
    status: 503,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Retry-After": "86400",
      "Cache-Control": "no-store",
    },
  });
}

export const config = {
  // Bez výnimiek: nedostupné má byť všetko vrátane /api/dopyt a obrázkov.
  matcher: "/:path*",
};
