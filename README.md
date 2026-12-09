# KMS-CTRL-CREATE

**[Odpri spletno predstavitev](https://kms-ctrl-create.tilen-jeger.workers.dev)**

Pripravil sem predlog prenove spletne strani Kluba mariborskih študentov za natečaj **CTRL+CREATE 2026**. Želel sem, da obiskovalec hitro najde projekte KMŠ, izve, kako se včlaniti, in dobi informacije za obisk Pisarne.

## Kaj sem vključil

- **Domača stran** predstavi klub, njegove projekte in Pisarno. Na strani **Dogodki** lahko projekte filtriraš po kategorijah in odpreš njihove uradne predstavitve.
- **Pisarna** ima svojo stran z opisom prostora, fotografijami, zemljevidom in povezavo za pot.
- **Članstvo** vodi na uradni obrazec KMŠ, **Priložnosti** pa predstavijo možnosti sodelovanja.
- **O nas**, **Novice** in **Kontakt** združujejo informacije o klubu, arhivske objave in kontaktne podatke. Kontaktni obrazec pripravi e-poštni osnutek, prijava na e-novice pa je neaktivna demonstracija.

## Oblikovanje in izvedba

Stran sem zasnoval kot študentsko revijo. Uporabil sem veliko tipografijo, rdeče poudarke, fotografije iz gradiva KMŠ in kratke animirane fotografske prehode. Postavitev je prilagojena tudi telefonom, animacije pa upoštevajo nastavitev za zmanjšano gibanje.

Projekt uporablja React, TypeScript, Vite in GSAP. Vsebino urejam v datotekah projekta. Objava poteka prek Cloudflare Workers.

Podstrani uporabljajo razporeditev po vzoru Pisarne. Fotografije so na širših zaslonih izmenično levo ali desno od besedila, na ožjih pa pod njim.

## Lokalni zagon

Za lokalni zagon potrebuješ Node.js in npm.

```sh
npm ci
npm run dev
```

Z `npm run typecheck` preverim tipe, z `npm run build` pa pripravim datoteke za objavo v mapi `dist`.

## Avtorstvo in viri

Sem **Tilen Jäger**. Določil sem smer prenove, izbiral oblikovne rešitve in usmerjal spremembe. Pri izvedbi kode, preverjanju in dokumentaciji sem uporabljal AI-orodja. [Avtorstvo in uporaba AI](docs/AUTHORSHIP.md) · [Viri fotografij](docs/PHOTO_IMPORT.md)
