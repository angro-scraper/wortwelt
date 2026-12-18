# WortWelt — organski rast i pretplate: kontrolni snapshot

**Očitano:** 18.12.2026. (Europe/Berlin)

**Cilj vlasnika:** 10.000 korisnika i 500 aktivnih plaćenih pretplata.

**Status:** cilj je aktivan, nije ostvaren i dostupni podaci ne daju pouzdan
trenutni zbir.

## Prodavnice

- [Google Play listing](https://play.google.com/store/apps/details?id=de.wortwelt.app)
  javno prikazuje `1+` preuzimanja, poslednje ažuriranje 25.10.2026. i dve
  snimke ekrana. To je prag prodavnice, ne tačan broj instalacija ili ljudi.
- Javni Play opis i dalje kaže: “A local speaking exercise is only available
  after parental approval.” To je netačno za sadašnji proizvod: nema govorne
  vežbe ni mikrofonske dozvole. Postojeći nemački i engleski ispravljeni predlog
  je u `STORE_LISTING_DRAFT.md`; nije unet u Console.
- [Apple App Store DE listing](https://apps.apple.com/de/app/wortwelt/id6799439071)
  prikazuje verziju 1.2, cenu 3,99 € mesečno u Nemačkoj i 7 dana probe u opisu.
  Listing je označen kao engleski jezik, uprkos nemačkom opisu; nema dovoljno
  ocena da prikaže pregled. Javni prikaz ne dokazuje kupovinu, aktivnu probu ni
  broj aktivnih pretplatnika.
- Plaćeni aktivni pretplatnici i korisnici nisu očitani iz vlasničkih analitika.
  Ne računati probe kao plaćene pretplate, a `1+` ne koristiti kao bazu cilja.

## Metricool — samo read-only pregled zajedničkog AMIA brenda

- Brand `AMIA Technologies` ima povezanu Facebook stranicu i Instagram nalog
  `amia.technologies.rs`; to nisu namenski WortWelt profili. Njihov doseg i
  metrike ne pripisivati WortWelt-u.
- Pregled rasporeda za 18–25.12, 26.12–02.01. i 03–10.01. nije našao nijednu
  zakazanu stavku jasno označenu kao WortWelt. Raspored sadrži sadržaj drugih
  AMIA proizvoda, uključujući Slovolov; ništa od toga nije menjano.
- Metricool preporuka vremena za Facebook u opsegu 18–25.12. ima najviši
  prikazani rezultat u sredu u 12:00 po `Europe/Berlin` (15.834). Instagram u
  istom pregledu vraća samo nule, bez korisnog signala. Ovo je zbirni signal
  zajedničkog AMIA profila, ne WortWelt publike.
- Raniji pokušaj kreiranja WortWelt objave je eksplicitno odbijen. Objava nije
  napravljena; odbijanje se ne zaobilazi drugim Metricool endpoint-om ili
  drugim kanalom. Nema potvrđenog WortWelt social reach-a.

## Sajt i sledeće merljive prepreke

- Javni čitač nije mogao da otvori `/deutsches-alphabet/`,
  `/erste-deutsche-woerter/` ni `/buchstaben-schreiben/`. To ne dokazuje da su
  rute nedostupne; proveru živog CTA odredišta treba završiti u normalnom
  pregledniku pre korišćenja tih linkova u novom javnom sadržaju.
- Search Console impresije/klikovi i tačni Store akvizicioni podaci nisu
  potvrđeni. Nema osnova da se izračuna konverzija ka 10.000/500.
- Android Play i Apple StoreKit stvarna kupovina/restore nisu potvrđeni u ovoj
  sesiji; lokalni testovi/mockovi nisu zamena za testiranje prodavničkog
  checkout-a.

## Sledeći koraci bez nagađanja

1. Ispraviti zastareli Play opis u vlasničkoj Console sesiji i potvrditi nemački
   storefront preview; promena nije poslata.
2. Ispraviti nemačku jezičku oznaku/listing lokalizaciju u App Store Connect-u;
   javna oznaka trenutno je English.
3. Očitati jedinstvene akvizicije, aktivne uređaje, kupovine, probe i aktivne
   plaćene pretplate iz obe prodavničke analitike, sa istim periodom.
4. Pre nove promocije proveriti žive linkove i poštovati trenutno odbijanje
   Metricool upisa. Ne prijavljivati zajedničke AMIA metrike kao WortWelt rast.
