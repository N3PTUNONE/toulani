# Toulání: jak dostat aplikaci do iPhonu

## 1. Zveřejnění zdarma na GitHub Pages (jednou, asi 10 minut)
1. Založ si účet na https://github.com (zdarma).
2. Vpravo nahoře **+ → New repository**. Název třeba `toulani`, nastav **Public** a klikni na **Create repository**.
3. Klikni na **uploading an existing file** a přetáhni sem všechny soubory a složky (`img`, `vendor`) z této složky:
   `index.html`, `manifest.webmanifest`, `sw.js`, `icon-180.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`.
   Potvrď tlačítkem **Commit changes**.
4. **Settings → Pages**: v části *Branch* vyber `main`, složku `/ (root)` a klikni na **Save**.
5. Za 1–2 minuty bude aplikace na adrese `https://TVOJE-JMENO.github.io/toulani/`.

## 2. Instalace do telefonu
Adresa: https://n3ptunone.github.io/toulani/

**iPhone:** otevři adresu v **Safari** (ne v Chromu), klepni na **Sdílet → Přidat na plochu**.

**Android:** otevři adresu v **Chromu**, klepni na **⋮ → Instalovat aplikaci** (nebo **Přidat na plochu**).

Aplikace pak funguje i **bez signálu**. Internet potřebuje jen počasí, mapa, hledání míst, trasy a AI.

## Jak se používá
1. **Výlety → Nový výlet**: cíl, termín, kdo jede. Každý výlet má vlastní balení, místa, deník i útraty.
2. **Balení**: v kroku *Vybrat věci* klepni v katalogu na to, co potřebuješ. Novou věc napiš do hledání, zvol kategorii a zůstane uložená i pro příště. V kroku *Zabalit* odškrtávej a kdykoli něco přidej.
3. **Mapa**: místo najdi v hledání, klepni do mapy nebo přidej svou polohu. Trasa se spočítá autem i pěšky.
4. **Deník**: večer hvězdičky, pár vět a místa, kde se ti líbilo.
5. **Katalog**: přejmenování, přesun a mazání věcí, úprava kategorií. **Rádce**: tipy a postupy. **Nouze**: tísňová čísla a první pomoc.

## Sdílení (Nastavení → Sdílet a nainstalovat)
- **QR kód a odkaz** na aplikaci pro parťáky. Každý má v aplikaci jen svoje data.
- **Poslat výlet** souborem (WhatsApp, e-mail…). Parťák ho načte přes Nastavení → Načíst soubor.
- **Android:** z Garmin Connect, Stravy, Mapy.cz nebo Správce souborů jde soubor GPX/FIT/TCX nebo výlet poslat přes **Sdílet → Toulání**. iPhone tohle webovým aplikacím nedovoluje, soubor tam nahraj ve výletu na Mapě nebo v Nastavení.

## 3. Data a zálohy
- Data jsou uložená **jen v telefonu**, v aplikaci Toulání.
- **Nastavení → Zálohovat na Google Disk** otevře sdílení. Vyber v něm *Uložit do Souborů → Google Drive* nebo aplikaci Disk.
- Obnovení: **Nastavení → Načíst soubor** a vyber zálohu. Výlety se sloučí, nic se nesmaže.
- Pokud aplikaci smažeš z plochy, smažou se i data. Předtím si udělej zálohu.

## 4. AI pomocník zdarma (tipy na okolí)
V **Nastavení → AI pomocník** si vyber jednu možnost:
- **Zkopírovat dotaz**: aplikace připraví dotaz, ty ho vložíš do **PocketPal** (lokální AI v iPhonu) nebo do Gemini a odpověď vložíš zpět. Nemusíš nic nastavovat.
- **Gemini**: bezplatný klíč získáš na https://aistudio.google.com/apikey (přihlásíš se Google účtem, platební karta není potřeba). Klíč zůstává jen v telefonu a do záloh se neukládá. Model `gemini-flash-latest` jde vždy na nejnovější rychlý model. Bezplatná verze má denní limit dotazů.
- **Lokální AI**: Ollama nebo LM Studio na počítači. Ze stránky na https jde použít jen adresa `http://localhost:...`, tedy když Toulání otevřeš přímo na tom počítači. V Ollamě nastav proměnnou prostředí `OLLAMA_ORIGINS=*`.

## 5. Aktualizace
Upravený `index.html` nahraj na GitHub stejně jako v kroku 3. Pokud sw.js měníš, zvyš v něm číslo verze (`toulani-v2` na `toulani-v3`). Telefon si novou verzi stáhne při dalším spuštění s internetem.

## Co funguje jen v nainstalované aplikaci (ne v náhledu na claude.ai)
Stahování počasí, mapa, hledání míst, obrázky, poloha GPS, Gemini a lokální AI. Náhled na claude.ai tyto přístupy blokuje.
