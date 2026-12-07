# Toulání – instructions for AI coding assistants (Gemini CLI, local models)

Czech-language PWA for car trips to the mountains. Owner speaks Czech: write all UI text in Czech.

## Files
- `index.html` – the whole app: HTML + CSS + JS in one file, no build step, no frameworks.
- `sw.js` – service worker (offline). Bump `V` when shipping changes.
- `manifest.webmanifest`, `icon-*.png` – PWA install (iPhone: Safari → Add to Home Screen).
- Hosted on GitHub Pages. Must also keep working when opened as a claude.ai artifact (no network, no GPS there).

## Architecture (index.html)
- State `S` (JSON) is stored in `localStorage['partak']` and in `<script id="st">` (claude.ai artifact saves). Never store secrets in `S`.
- Device prefs `P` (`localStorage['toulani-prefs']`): high contrast, GPS position, AI settings incl. Gemini API key.
- `S`: `{v:2, cats, trips[], cur, me, tpl[], vig[], rates{}, emc}`; `migrate()` upgrades old data – keep it backward compatible.
- Trip: `{id,name,place,country,from,to,people,crew[],status:'plan'|'active'|'done',days{date:{plan,mode,stops[],wx,tmin,tmax,gust,prec,snow,code,gpx,mlink}},items[],costs[],diary[],recs[],chk{}}`.
- Cost: `{id,cat,name,amount,cur,payer,pay:'card'|'cash',date,liters?,vig?}`; amounts converted to CZK by `S.rates`.
- Views: `vVylet, vBaleni, vAuto, vUtraty, vDenik, vNouze, vArchiv, vNast`, routed by `location.hash`. `render()` rebuilds the page; events are delegated (`data-act` clicks, `data-*` change handlers).
- AI: `ai(prompt)` → Gemini REST (`generativelanguage.googleapis.com`), OpenAI-compatible local server (`/chat/completions`), Claude (artifact only) or "copy" mode (user pastes answer back).
- Weather & geocoding: Open-Meteo (free, no key). Maps: Mapy.cz URL API (`mapy.com/fnc/v1/route`, `/showmap`).
- Track import: `parseGPX`, `parseTCX`, `parseFIT` (minimal binary FIT reader: record + session messages).

## Rules
- Escape every user/file value with `esc()` before inserting into HTML.
- Keep 44px touch targets, 16px inputs, mobile-first layout.
- Test by serving the folder (`python -m http.server`) and opening http://localhost:8000.
- Emergency numbers and first-aid steps must stay accurate; don't change them without a reliable source.
