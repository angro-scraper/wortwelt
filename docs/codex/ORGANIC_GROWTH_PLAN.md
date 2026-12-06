# WortWelt — organski rast

## Cilj

Raditi ka 10.000 korisnika i 500 aktivnih pretplata. To je cilj, ne prognoza
niti trenutno stanje. Prvi zadatak je uspostavljanje pouzdane početne metrike.

## Kako ćemo meriti cilj

- „Korisnik” u aplikaciji bez naloga i bez praćenja nije moguće tačno
  deduplikovati preko Apple-a i Google-a. Primarni javni pokazatelj dosega biće
  zbir first-time downloads / novih korisnika koje svaka prodavnica prijavi;
  taj zbir je proxy, ne broj jedinstvenih ljudi. Aktivne uređaje za prethodnih
  30 dana izveštavati posebno po prodavnici i ne sabirati ih kao tačne osobe.
- Cilj 500 pretplata znači 500 trenutno aktivnih plaćenih mesečnih članstava,
  zbirno po prodavnicama na isti datum. Sedmodnevne probe prikazivati zasebno,
  ne kao plaćene pretplate.
- Odnos 500/10.000 = 5% je aritmetički odnos ciljeva, ne prognoza konverzije.
- Organski funnel pratiti kroz agregate: pretraživačke impresije/klikove,
  posete listing stranici, first-time downloads, aktivne uređaje i plaćene
  pretplate. Bez in-app analitike, identifikatora dece, mikrofona ili UTM
  parametara koji bi nepotrebno povezivali ponašanje.
- Svaki mesečni snapshot mora imati datum, period i naziv izvorne metrike.
  Ako vlasnički dashboard-i nisu dostupni, upisati `nepoznato`, ne procenjivati.

## Poznato i nepoznato

- Google Play javni listing je vidljiv; javna stranica u ovom pregledu prikazuje
  oznaku „1+” preuzimanja, što nije precizan broj instalacija.
- Nije potvrđen broj jedinstvenih/aktivnih korisnika, zadržavanje, konverzija niti
  aktivnih pretplatnika. App Store Connect metrike nisu očitane.
- Aplikacija u repozitorijumu radi bez naloga, oglasa, analitike i mikrofona;
  napredak ostaje lokalno. Ne uvoditi praćenje dece radi merenja kampanje.
- Cena od 3,99 € mesečno i moguća 7-dnevna proba važe prema lokalnom listing
  tekstu; dostupnost ponude i cena moraju se prikazati prema samoj prodavnici.

## Merenje koje treba uspostaviti

Na početku svakog meseca zabeležiti iz Play Console i App Store Connect-a:

1. aktivni uređaji/aktivni korisnici za prethodnih 30 dana, po prodavnici;
2. prvi put instalirali i zadržali aplikaciju (D1/D7/D30), ako prodavnica daje
   agregat bez identifikovanja dece;
3. aktivne plaćene pretplate, nove pretplate, otkazi i neto promenu;
4. store-page posete i konverziju u instalaciju;
5. svaki broj sa datumom, periodom, geografijom i nazivom tačne Play/App Store
   metrike. Ne mešati „preuzimanja”, instalacije, aktivne uređaje i korisnike.

Ne postavljati cilj kampanje kao da su dostupne precizne analitike unutar app-a.
Ne dodavati SDK analitike/oglašavanja bez zasebne procene privatnosti i pregleda
zahteva dečjih prodavnica.

## Organski plan za 12 nedelja

### Nedelje 1–2: osnova

- Objaviti i pregledati `/deutsch-lernen/`, `robots.txt` i sitemap na Renderu.
- Proveriti direktno otvaranje landing i privacy/support URL-ova na telefonu.
- Ažurirati javni Google Play opis tako da ne pominje govornu vežbu/mikrofon;
  aplikacija ih ne koristi. Ponovo proveriti listing posle Google obrade.
- Potvrditi javni Apple listing i uskladiti njegov opis i linkove.
- Zabeležiti početne store metrike; bez njih se ne izračunava rast.

### Nedelje 3–6: korisne nemačke stranice

- Lokalno su pripremljena četiri vodiča: `/deutsches-alphabet/`,
  `/erste-deutsche-woerter/`, `/buchstaben-schreiben/` i
  `/deutsche-geschichten/`. Svaki ima stvarne primere i aktivnost koju porodica
  može raditi i bez aplikacije.
- Svi vodiči su povezani međusobno, sa landing stranicom i javnim app/store
  ulazima; samo javne statičke stranice su u sitemap-u.
- Zatražiti indeksiranje kroz Search Console nakon što vlasnik potvrdi domen.
- Objaviti po jedan edukativni isečak nedeljno na zvaničnom porodičnom kanalu;
  roditeljima, ne deci, bez obećanja o rezultatima učenja.
- Četiri gotova nacrta na nemačkom nalaze se u
  `docs/codex/ORGANIC_CONTENT_CALENDAR.md`; vlasnik može da ih objavi na
  zvaničnom roditeljskom kanalu i da doda odgovarajući link ka besplatnom
  vodiču. Nacrti nisu objavljeni.

### Nedelje 7–12: iteracija

- Svake dve nedelje pregledati impresije/klikove u Search Console-u i store
  posete/install konverziju u konzolama.
- Osvežiti samo stranice sa relevantnim upitima i slabim CTR-om; ne praviti
  tanke duplikate ključnih reči.
- Prikupiti dobrovoljne povratne informacije roditelja bez prikupljanja imena,
  glasa ili školskih podataka dece.
- Nastaviti samo sadržaj koji donosi organski store-page saobraćaj ili korisnu
  povratnu informaciju; porediti mesečne kohorte i neto aktivne pretplate.

## Granice i zavisnosti

- Nijedna objava ili izmena store listinga nije poslata u ovom planu.
- Render deploy ni javna dostupnost SEO stranica nisu potvrđeni; `render.yaml`
  opisuje Static Site build, ali ne beleži dashboard branch/deploy status.
- Za Search Console, App Store Connect ili Play Console promene potrebni su
  odobren nalog/domen i potvrda vlasnika ako se radi o spoljašnjoj objavi.
- Cilj 10.000/500 ostaje aktivan dok ga stvarni agregatni podaci ne potvrde.

## Provera stanja — 2026-12-06

- Organski sadržaj i četiri roditeljska objavna nacrta postoje lokalno; nijedna
  društvena objava nije poslata.
- Metricool trenutno vraća da nijedna društvena mreža nije povezana za izabrani
  brand. Za analitiku i zakazivanje vlasnik mora povezati zvanični roditeljski
  kanal; deca nisu ciljana.
- Landing stranica sada uključuje direktne Google Play i App Store CTA linkove.
  Structured data cenu preuzimanja postavljaju na 0 EUR; Premium cena je samo u
  vidljivom tekstu, odvojena od cene same aplikacije.
- Ove izmene su lokalne. Nije potvrđen Render deploy, Search Console vlasništvo,
  indeksacija niti početni agregat iz prodavnica.
