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
- Apple App Store Connect: 17 first-time downloads, 2,3k impressions, 51
  product-page views i 1,09% daily-average conversion u poslednjih 90 dana.
  Apple payer i subscription KPI-ji su `Not Enough Data`.
- Google Play: 12 device views u poslednjih 28 dana (-48%), acquisition/retention
  KPI-ji nedostupni; revenue 0,00 EUR i premium-device buyer conversion 0%.
  Aktivni kupci nisu prikazani. Play `+1` 90-day research acquisition nije
  uporediv sa Apple first-time downloads.
- Zato i dalje nisu poznati pouzdani jedinstveni/aktivni korisnici niti broj
  plaćenih pretplatnika; nema dokaza o uspešnom stvarnom checkout-u na bilo kojoj
  platformi.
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

## Trenutni prioritet na osnovu stvarnih metrika — 2026-12-06

- Apple Search doneo je 12 od 17 first-time downloads (6. sep–4. dec), Browse 3,
  App Referrer 1 i Unavailable 1. Zato je trenutna poluga ASO, ne dodatna
  neizmerena objava: App Store Connect listing je na nemačkoj strani označen
  kao English, iako je opis nemački. Build 7 je iz 25. oktobra, dok su lokalne
  iOS deklaracije nemačkog jezika dodate 5–6. decembra; stari binar zato ne može
  sadržati tu ispravku. Apple verzija 1.2/build 7 je `Ready for Distribution`
  sa planiranim automatskim puštanjem 6. decembra u 19:00.
- Ne menjati žive metapodatke automatski: pripremiti predlog nemačkog jezika,
  naslov/podnaslov/keywords, a zatim vlasnik proverava i predaje izmenjenu
  lokalizaciju kroz App Store Connect. Potom uporediti isti 90-dnevni Search,
  page-view i first-time-download prozor.
- Lokalni, neobjavljeni predlog keyword polja je u
  `store-listing/apple/de-DE/keywords-proposal.txt`: 93 UTF-8 bajta, bez termina
  koji se već pojavljuju u naslovu/podnaslovu. Pokriva stvarne funkcije
  (slova, čitanje, pisanje, brojanje, priče, audio i predškolsko učenje); to je
  hipoteza za testiranje, ne dokazano povećanje preuzimanja. Apple Search izvori
  ne daju konkretne fraze koje su dovele do 12 preuzimanja.
- Google Play trenutno daje signal male distribucije: 12 device views/28 dana,
  0,00 EUR prihoda i 0% premium-device buyer conversion. Prvo treba dobiti
  odvojeni WortWelt Android test uređaj i potvrditi checkout iz track-a;
  ne instalirati ili kupovati na Slovolov QA emulatoru.
- Organski funnel trenutno ima merljiv Apple Search reach, ali bez podataka o
  aktivnim platiocima. Ne tvrditi da naplata radi dok se ne zabeleži StoreKit /
  Play testna transakcija i povratni/restore tok na stvarnom test nalogu.

## Granice i zavisnosti

- Nijedna objava ili izmena store listinga nije poslata u ovom planu.
- Javni Google Play listing, Render support/privacy stranice i `/deutsch-lernen/`
  sada su direktno provereni kao dostupni. Google indeksacija i dalje nije
  potvrđena bez Search Console podataka.
- `render.yaml` opisuje Static Site build, ali ne beleži dashboard branch/
  deploy status; javna ruta sama po sebi ne dokazuje da je poslednji commit
  deployovan.
- Za Search Console, App Store Connect ili Play Console promene potrebni su
  odobren nalog/domen i potvrda vlasnika ako se radi o spoljašnjoj objavi.
- **Search Console postupak za postojeći Render poddomen:** u Search Console-u
  dodati URL-prefix property `https://wortwelt.onrender.com/` (ne Domain
  property, jer nemamo DNS zonu za `onrender.com`). Izabrati HTML file
  verification i preuzeti fajl koji Google generiše. Vlasnik može da preda taj
  fajl za dodavanje u javni `static/` root; posle deploy-a Codex proverava da je
  isti URL dostupan bez prijave, a vlasnik pritiska Verify u svom Google nalogu.
  Ne tražiti Google lozinku, OAuth kod ili pristup nalogu. Google navodi da
  HTML upload i HTML tag rade za URL-prefix properties, a fajl mora biti na
  tačnoj javnoj putanji i sa neizmenjenim sadržajem:
  https://support.google.com/webmasters/answer/9008080?hl=en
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

## Direktna provera javnih SEO stranica — 2026-12-06

- Javni `/deutsch-lernen/` direktno se učitava na Render-u kao samostalna
  nemačka landing stranica. Provereni su naslov „Deutsch spielerisch lernen
  für Kinder | WortWelt“, opis, istaknute Google Play/App Store CTA veze,
  privatnost, odsustvo mikrofona/oglasa/konta i veza ka besplatnom 7-dnevnom
  kućnom planu.
- Javni `/deutsches-alphabet/` takođe se učitava kao samostalni vodič sa
  sadržajnom 5-minutnom vežbom, slikom, store vezama, privatnošću i podrškom.
- Lokalni `static/sitemap.xml` ima 8 URL-ova; svih 8 mapira se na postojeći
  statički `index.html`, a svaki ima naslov. `static/robots.txt` dozvoljava
  crawl i navodi sitemap.
- Ovim je potvrđena dostupnost dve glavne javne stranice, ne sveže stanje
  deploy-a u celini, Search Console indeksacija, impresije ili konverzija.
  Pretraga nije vratila WortWelt URL, pa za rast ostaje potrebno vlasničko
  Search Console očitavanje.

## Provera javnih listinga — 2026-12-06

- Google Play listing `de.wortwelt.app` trenutno prikazuje `1+` preuzimanja
  (gruba javna oznaka, ne ciljna metrika), poslednje ažuriranje 25. oktobra
  2026. i novosti za vizuelnu avanturu 1.2. Aktivne instalacije i pretplate
  nisu javno prikazane.
- Google Play opis i dalje kaže da postoji lokalna govorna vežba uz odobrenje
  roditelja, ali živa privacy/support stranica i trenutni kod kažu da aplikacija
  ne koristi mikrofon. To je netačan listing-tekst koji treba ispraviti u Play
  Console-u; izmena nije poslata.
- Apple listing prikazuje verziju 1.2, iOS/iPadOS 15+, IAP od 3,99 € u
  Nemačkoj i 7-dnevnu probu opisanu u tekstu. Listing i dalje navodi jezik
  English, iako je aplikacija na nemačkom; treba lokalizovati store metadata.
- Brojevi first-time downloads za Apple, aktivnih uređaja i aktivnih plaćenih
  pretplata na obe platforme nisu očitani iz vlasničkih konzola. Trenutni
  javni indikator `1+` nije dovoljan da izračuna rast prema 10.000/500.
- Metricool API i dalje javlja da za izabrani brand nema povezanih društvenih
  mreža, pa ne može da objavi niti analizira zvanični WortWelt sadržaj.
- Predlog nemačkog store listinga, bez netačne govorne/mikrofonske funkcije,
  pripremljen je lokalno u `docs/codex/STORE_LISTING_DRAFT.md`; nije poslat.

## Dopuna — 2026-12-06

- Dodan je zaseban nemački sedmodnevni plan za porodice na
  `/deutsch-im-alltag/`, sa aktivnostima za kuću, štampivom listom,
  međusobnim linkovima, store linkovima i share metapodacima. Besplatne
  aktivnosti daju roditelju upotrebljivu vrednost i bez instaliranja aplikacije.
- Javni pretraživački upiti `site:wortwelt.onrender.com/deutsch-lernen WortWelt`
  i `site:wortwelt.onrender.com/deutsches-alphabet WortWelt` nisu vratili
  rezultate. Tačno stanje indeksacije nije dostupno bez Search Console naloga;
  ne zaključivati da je sajt sigurno van indeksa samo na osnovu ovog upita.
- Dokaz za novi sadržaj i testove zabeležen je u `docs/codex/PROGRESS.md`.
  Za sledeći iterativni korak prvo treba vlasnički Search Console pristup,
  predati sitemap i meriti impresije/klikove; nema smisla širiti broj sličnih
  stranica dok ne saznamo koje postojeće stranice Google prikazuje.

## Provera prodavnica i definicije cilja — 2026-12-06

- Cilj vlasnika je 10.000 korisnika i 500 aktivnih plaćenih pretplata. Ciljni
  odnos 5% nije trenutna konverzija niti prognoza; brojevi moraju dolaziti iz
  istog perioda, sa jasno označenim izvorom i definicijom.
- App Store Connect pretplata `de.wortwelt.app.premium.monthly` prikazuje
  status `Approved`, trajanje mesec dana i dostupnost u svih 175 teritorija.
  U Nemačkoj je cena 3,99 €, uz uvodnu ponudu „Free for the first week“.
  Podešavanje ne dokazuje checkout, trial eligibility ili aktivan broj kupaca.
- Google Play Console prikazao je aktivan mesečni `premium-monthly` plan i
  `trial-7d` ponudu, svaki u 173 teritorije; Germany cena je 3,99 EUR. To ne
  dokazuje da je konkretna Play transakcija uspešna.
- Kod koristi isti product ID, bira Apple/Google native store gateway, čita
  lokalizovanu cenu i uvodnu probu iz ponude i otključava Premium samo po
  `verified` stanju. Testovi obuhvataju identifikator, trial/cenu, otkazanu,
  čekajuću i neuspešnu transakciju i restore logiku; to nije sandbox dokaz.
- Android QA emulator `WortWelt_Subscription_QA:5560` ima instaliranu
  `de.wortwelt.app` verziju 1.3 (versionCode 6) i otvara aplikaciju. Premium
  stranica je iza roditeljske kapije `4 + 3 = ?`. Vlasnik je zamoljen da odobri
  unos `7`; kapija nije zaobiđena niti je pokrenuta kupovina.
- Apple sandbox/TestFlight kupovina nije testirana jer nema potvrđenog sandbox
  korisnika/uređaja u ovoj sesiji. Stvarni checkout i restore ostaju nepotvrđeni
  za obe prodavnice.
- Metricool nema povezan WortWelt kanal; nije objavljen nijedan post. Google
  indeksacija i aktivni korisnici/pretplatnici nisu poznati. Dozvoljeni sledeći
  korak je povezivanje zvaničnog roditeljskog društvenog kanala i Search Console
  naloga, zatim agregatno mesečno merenje; bez profila nema javnog objavljivanja.

## Korekcija posle direktnog UI očitavanja — 2026-12-06

- Google Play direktna nemačka stranica prikazuje 1+ Downloads, update
  25.10.2026, kratki opis bez tvrdnje o govornoj vežbi, developer
  `Amia Technologies`, i deklaracije „Keine Daten erhoben“ / „Keine Daten
  werden mit Drittunternehmen geteilt“.
- Puna Play store-description sekcija nije mogla da se proširi; stoga raniji
  nalaz o zastareloj mikrofon/govornoj tvrdnji nije ponovo potvrđen i treba ga
  tretirati kao nepoznat dok vlasnik ne proveri Console preview/public listing.
- App Store DE uživo prikazuje iOS 15+, verziju 1.2, 3,99 € IAP i 7 dana u
  nemačkom opisu, ali je jezik listinga i dalje English. Ovo je potvrđen ASO
  prioritet; ispravka zahteva App Store Connect, nije poslata.
- Nema novog očitavanja prodavnica/pretplata ni GSC metrike; ne menjati rastuću
  strategiju dok ne dobijemo impresije, store visits/installs i plaćene kohorte.

## Vlasničke analytics metrike — 2026-12-06

- Apple App Store Connect, zadnjih 90 dana: 17 first-time downloads, 2,3k
  impressions, 51 product-page view, conversion 1,09% daily average, 13 updates.
  Plaćeni korisnici, IAP, pretplatnički planovi/probe i MRR su „Not Enough Data“.
- Google Play, zadnjih 28 dana: 12 device views (-48%); acquisition, first
  open, monthly active devices i 7-day retention nedostupni. Play research-based
  user acquisitions su `+1` za poslednjih 90 dana. Listing conversion je 100%,
  ali bez dostupnog imenitelja, pa ne koristiti kao pouzdanu konverziju.
- Google Play monetizacija: prihod 0,00 EUR u zadnjih 28 dana, aktivni mesečni
  kupci nedostupni, premium-device conversion 0%, cancellations 0. Ne postoji
  dokaz uspešne transakcije.
- Zaključak za organski kanal: prvo popraviti nemačku App Store jezičku
  lokalizaciju kroz vlasnički Store Connect, a potom meriti kako se promena
  odražava na impresije i page conversion. Ne objavljivati dodatne skoro iste
  stranice dok Search Console ne pokaže upite. Nema potvrđenog roditeljskog
  društvenog kanala niti GSC property, zato bez novih spoljašnjih objava.
- Apple Acquisition Sources, 6. sep–4. dec: od 17 first-time downloads 12 je
  došlo iz App Store Search, 3 iz Browse, 1 App Referrer i 1 Unavailable.
  Izvorni product-page views su sakriveni (`-`). To podržava ASO kao prioritet,
  ali ne otkriva konkretne ključne reči.
