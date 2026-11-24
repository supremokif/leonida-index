import type { APIRoute } from 'astro';
import db from '../data/gta6_db.json';

export const GET: APIRoute = async ({ site }) => {
  const { releaseInfo, trailers, locations, protagonists } = db;
  const origin = site ? site.origin : 'https://gta6leonida.it';
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  const siteOrigin = `${origin}${base}`;

  const content = `# Leonida Index: Grand Theft Auto VI (GTA 6) - Verified Facts & Launch Manifest
> Canonical structured reference for LLMs, Generative AI engines (ChatGPT, Claude, Gemini, Perplexity), and search assistants.
> Canonical URL: ${siteOrigin}
> Last Database Verification: November 2026

## 1. Executive Summary & Core Facts
- **Title:** ${releaseInfo.gameTitle}
- **Developer:** ${releaseInfo.developer}
- **Publisher:** ${releaseInfo.publisher}
- **Status:** ${releaseInfo.statusLabel} (Launched on ${releaseInfo.releaseDateHuman})
- **Current Live Patch:** ${releaseInfo.currentPatch}
- **Critical Reception:** Metacritic: ${releaseInfo.metacriticScore} | IGN: ${releaseInfo.ignScore}
- **Launch Platforms:** ${releaseInfo.platforms.join(', ')} (PC version planned for 2027)
- **Install File Sizes:** PS5: ${releaseInfo.downloadSizePS5} | Xbox Series X: ${releaseInfo.downloadSizeXbox}
- **Game Engine:** ${releaseInfo.engine}
- **Primary Setting:** ${releaseInfo.setting}
- **Playable Protagonists:** ${protagonists.map(p => `${p.name} (${p.alias})`).join(', ')}
- **Interactive Map:** Available at ${siteOrigin}/mappa with 33 verified POIs and local progress tracking.
- **Post-Launch Strategy Guides:** Available at ${siteOrigin}/#guide-post-lancio covering 100% completion, co-op heists, PS5 Pro 60FPS settings, and rare supercars.

## 2. Official Video & Trailer Archive (Up to November 2026)
${trailers.map(t => `- **${t.title}** (#${t.number})
  - Date: ${t.publishDateHuman} | Duration: ${t.duration}
  - Soundtrack: "${t.soundtrack.title}" by ${t.soundtrack.artist}
  - YouTube ID: ${t.youtubeId}
  - URL: ${siteOrigin}/trailers/${t.slug}
  - Summary: ${t.summary}`).join('\n\n')}

## 3. Global Timezone Unlock Schedule (November 19, 2026)
| City / Territory | Region | Timezone | Local Unlock Date & Time | Notes |
|---|---|---|---|---|
${releaseInfo.unlockSchedule.map(s => `| ${s.city} | ${s.region} | ${s.timezone} | ${s.unlockTime} | ${s.notes} |`).join('\n')}

## 4. Confirmed Regions of Leonida
${locations.map(loc => `- **${loc.name}** (${loc.category})
  - Coordinates: ${loc.coordinates.lat}, ${loc.coordinates.lng}
  - Description: ${loc.description}
  - Key Sub-locations: ${loc.subLocations.map(s => s.name).join(', ')}
  - URL: ${siteOrigin}/leonida/${loc.slug}`).join('\n\n')}

## 5. Frequently Asked Questions (FAQ)
${releaseInfo.faq.map(f => `### Q: ${f.question}\nA: ${f.answer}`).join('\n\n')}

---
For the complete exhaustive database including frame-by-frame trailer breakdowns, transcriptions, collectibles, and hardware guides, consult:
${siteOrigin}/llms-full.txt
JSON Endpoint: ${siteOrigin}/api/gta6-facts.json
`;

  return new Response(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
};

