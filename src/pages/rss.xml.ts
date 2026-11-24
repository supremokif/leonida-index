import type { APIRoute } from 'astro';

export const GET: APIRoute = async ({ site }) => {
  const origin = site ? site.origin : 'https://gta6leonida.it';
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  const siteUrl = `${origin}${base}`;

  const items = [
    {
      title: 'Mappa Reale Interattiva dello Stato di Leonida - 33 POI Verificati',
      link: `${siteUrl}/mappa/`,
      description: 'Cartografia interattiva ad alta risoluzione con 33 POI: distretti, collezionabili segreti, rapine di coppia, servizi e fauna leggendaria con tracciamento progressi 100%.',
      pubDate: new Date('2026-11-24T12:00:00Z').toUTCString(),
    },
    {
      title: 'Grand Theft Auto VI - Disponibile Ora nel Mondo (Patch v1.02)',
      link: `${siteUrl}/`,
      description: 'Lancio mondiale confermato, recensioni da capolavoro (98/100 Metacritic), telemetria server e guide strategiche per PlayStation 5 e Xbox Series X|S.',
      pubDate: new Date('2026-11-19T00:00:00Z').toUTCString(),
    },
    {
      title: 'Guida Completa alla Mappa dello Stato di Leonida',
      link: `${siteUrl}/leonida/vice-city/`,
      description: 'Analisi fotografica 4K e dossier delle 6 regioni: Vice City, Leonida Keys, Grassrivers, Port Gellhorn, Ambrosia e Monte Kalaga National Park.',
      pubDate: new Date('2026-11-14T12:00:00Z').toUTCString(),
    },
    {
      title: 'Archivio Video & Analisi Trailer 1',
      link: `${siteUrl}/trailers/trailer-1/`,
      description: 'Analisi frame per frame, colonna sonora Love Is A Long Road e trascrizione integrale dei dialoghi di Lucia.',
      pubDate: new Date('2026-11-13T10:00:00Z').toUTCString(),
    },
    {
      title: 'Calcolatore Spazio Archiviazione SSD M.2',
      link: `${siteUrl}/storage-calculator/`,
      description: 'Stima lo spazio libero necessario su disco per l\'installazione di GTA 6 e la patch v1.02.',
      pubDate: new Date('2026-11-12T15:00:00Z').toUTCString(),
    },
  ];

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>GTA 6 Leonida Index - Notizie &amp; Intelligence Hub</title>
    <link>${siteUrl}</link>
    <description>Il feed ufficiale della community di Leonida Index: sblocco, mappe, trailer e guide per Grand Theft Auto VI.</description>
    <language>it-IT</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml"/>
    ${items
      .map(
        (i) => `
    <item>
      <title><![CDATA[${i.title}]]></title>
      <link>${i.link}</link>
      <guid>${i.link}</guid>
      <description><![CDATA[${i.description}]]></description>
      <pubDate>${i.pubDate}</pubDate>
    </item>`
      )
      .join('')}
  </channel>
</rss>`;

  return new Response(rss, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
