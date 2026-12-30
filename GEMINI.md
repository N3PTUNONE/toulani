# Toulání – instructions for AI coding assistants (Gemini CLI, local models)

Czech-language PWA for car trips to the mountains. Owner speaks Czech: write all UI text in Czech.

## Files
- `index.html` – the whole app: HTML + CSS + JS in one file, no build step, no frameworks.
- `sw.js` – service worker (offline). Bump `V` when shipping changes.
- `img/` – freely licensed photos (author, licence, source in `IMG`; keep the credits). `vendor/leaflet/` – Leaflet 1.9.4. New files must be added to `SHELL` in `sw.js`.
- `manifest.webmanifest`, `icon-*.png` – PWA install (iPhone: Safari → Add to Home Screen).
- Hosted on GitHub Pages. Must also keep working when opened as a claude.ai artifact (no network, no GPS there).

## Architecture (index.html)
- State `S` (JSON) is stored in `localStorage['partak']` and in `<script id="st">` (claude.ai artifact saves). Never store secrets in `S`.
- Device prefs `P` (`localStorage['toulani-prefs']`): high contrast, GPS position, AI settings incl. Gemini API key.
- `S`: `{v:3, cats, catalog[{id,name,cat}], trips[], cur, me, tpl[], vig[], rates{}, emc}`; `trips` may be empty (`T()` returns `BLANK`). `migrate()` upgrades old data and imported files – keep it backward compatible; a self-check runs on 127.0.0.1.
- Trip: `{id,name,place,country,lat,lon,from,to,people,crew[],items[],points[{name,lat,lon,note}],routes[{mode,from,to,via[]?,loop?,km,min,pts}] (loop: `to` = start; use `rName()`/`rStops()`); walking routes also `up,down,at` (start time, `darkH()`/`sunT()` compare the return with sunset),recs[],diary[{date,text,rating,places[]}],costs[],notes,wx,chk{},plan{date:text},rem[{text,d,time,done}],pwx{at,by},trans['car'|'train'|'bus'|'plane'],legs[{kind,from,to,d,time,arr,no,note}],budget}`; points, routes and recs may have `day`. Past trips are derived from the date (`past()`).
- Cost: `{id,cat,name,amount,cur,payer,pay:'card'|'cash',date,liters?,vig?}`; amounts converted to CZK by `S.rates`.
- Views: global `vVylety, vForm, vKatalog, vRadce, vNouze, vNast, vSdilet, vPrijem`; inside a trip `vVylet, vBaleni, vMapa, vDenik, vUtraty, vAuto, vSpoje, vPoslat` (`TRIPTABS`), routed by `location.hash`. `render()` rebuilds the page; the Leaflet element is kept and re-inserted. Events are delegated (`data-act` clicks, `data-*` change handlers).
- AI: `ai(prompt)` → Gemini REST, Claude Messages API (`anthropic`), OpenAI-compatible services in `AIS` and a custom server (`local`), Claude in the artifact preview (`claude`), or "copy" mode (user passes the prompt to a phone app such as Bionic). Keys live in `P.ai.keys`, never in `S`.
- AI features in a trip: `aiRun(k, tid, prompt, {json,img,done,x})` keeps one query in `AIQ` and repaints only `#aib-<k>` (never `render()`, it would wipe half-typed text). AI answers are proposals: validate with `parsePack/parseTrip/parseBill`, write only after the user confirms. `aiCtx()` must not contain crew names, contacts or costs.
- Transport: `hasT(t,...)` hides car, ticket and flight parts a trip does not use.
- Packing: `dedupe()`/`ALIAS` run once per data set (`S.dd`); `mergeItem()` merges catalogue items in all trips.
- Day plan: `vDay()` on the home screen for the `active()` trip and in the overview; per-point forecast in `loadPwx()`. No push notifications (no server): reminders export to the calendar (`remIcs`).
- Weather and town suggestions: Open-Meteo. Place search: Nominatim (max 1 request/s, no autocomplete – their policy). Routes: car = OSRM on routing.openstreetmap.de; walking = BRouter (`hikeRoute`, volunteer server: one request per added route, one retry), fallback OSRM + Open-Meteo elevation (`addEle`, marked `alt`). Tiles: OSM, OpenTopoMap, waymarkedtrails. All free, no keys. Links to Mapy.cz via `mapy.com/fnc/v1`.
- Sharing: `payload()` (whitelist of trip fields, never `ice/iceTel/route/packed`) → link `#t=` (`pack/unpack`, deflate + base64url) or file `{toulani:4,by,parts,trip}`. Everything received goes through `setPend()` → preview `vPrijem` → `takePend()`; never write received data without the preview.
- Merge: `touch()` calls `stamp()`, which diffs each trip against `SNAP` and sets row time `m`, tombstones `t.del`, field times `t.mt` and hashes of older texts `t.hs`. `mergeTrip(mine, theirs, parts, by)` merges by row `id`. New trip fields must be added to `COL`/`FG` and `payload()`. After replacing `S.trips` call `snapAll()`.
- Track import: `parseGPX`, `parseTCX`, `parseFIT` (minimal binary FIT reader: record + session messages).

## Rules
- Escape every user/file value with `esc()` before inserting into HTML.
- Keep 44px touch targets, 16px inputs, mobile-first layout.
- Test by serving the folder (`python -m http.server`) and opening http://localhost:8000.
- Emergency numbers and first-aid steps must stay accurate; don't change them without a reliable source.
