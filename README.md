# Visit Kotor

Digitalni audio vodič kroz Kotor (Next.js 16, App Router).

## Lokalno

```bash
npm install
npm run dev        # http://localhost:3000
```

## Postavljanje na Render (test verzija)

1. **GitHub:** napravite prazan **privatni** repozitorijum (npr. `visitkotor`) na github.com.
   Na stranici repozitorijuma kliknite „uploading an existing file“, prevucite SVE fajlove
   i foldere iz ovog foldera i kliknite „Commit changes“.
2. **Render:** render.com → **New** → **Blueprint** → povežite GitHub i izaberite repozitorijum
   → **Apply**. Render sam čita `render.yaml`.
3. Prva izgradnja traje 3–5 minuta. Link je oblika `https://visitkotor.onrender.com`
   (ako je ime zauzeto, Render doda nastavak).

Napomene:
- Besplatni plan „zaspi“ posle 15 minuta bez posjeta; prvo otvaranje tada traje ~50 sekundi.
- `SITE_PREVIEW=1` krije sajt od Googla. Obrišite tu varijablu u Render → Environment pri lansiranju.
- Zaključavanje tura je isključeno dok Monri ne proradi. Uključuje se sa `PAYWALL=on` i dugim
  nasumičnim `ACCESS_SECRET` u Render → Environment. Provjera: `node scripts/paywall-check.mjs <url> <secret>`.
- Svaka nova verzija koda postavljena na GitHub automatski se objavljuje na Renderu.
