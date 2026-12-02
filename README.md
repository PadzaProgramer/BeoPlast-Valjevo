# BeoPlast Valjevo

Sajt za PR PVC I AL SYSTEM BEOPLAST (Valjevo) — PVC i aluminijumska stolarija.
Jedna stranica, React + Vite + Tailwind, bez servera.

## Pokretanje lokalno

```bash
npm install
npm run dev      # http://localhost:3000
```

## Provera i build

```bash
npm run lint     # tsc --noEmit
npm run build    # izlaz u dist/
npm run preview  # pregled build-a
```

## Objava

Svaki push na `main` pokreće `.github/workflows/deploy.yml` koji radi build
i objavljuje `dist/` na GitHub Pages.

Jednokratno podešavanje: **Settings → Pages → Source: GitHub Actions**.

`vite.config.ts` koristi `base: './'` pa build radi i na podputanji
(`korisnik.github.io/BeoPlast-Valjevo/`) i na sopstvenom domenu.

## Upiti sa sajta

Hosting je statički, bez backend-a. Forma za ponudu sastavi tekst upita i
preda ga na **WhatsApp** ili **imejl** preko popunjenog linka. Telefon i
imejl su u `src/data/beoplastData.ts` (`CONTACT_INFO`).

## Sadržaj

Tekstovi, proizvodi, fotografije i galerija su u `src/data/beoplastData.ts`.
Fotografije su u `public/assets/radovi/`.

## Čeka potvrdu vlasnika pre objave

Sledeće tvrdnje su u tekstu bez izvora i treba ih potvrditi ili skloniti:
`Uw do 0.78 W/m²K`, `nosivost do 300 kg`, `5 tačaka zaključavanja`,
„besplatno merenje", „dugoročna garancija". Takođe: tačnost kontakt podataka
i da li je glavni kanal WhatsApp ili Viber.
