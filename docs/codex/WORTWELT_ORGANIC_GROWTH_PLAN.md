# WortWelt — organski rast ka cilju

**Cilj vlasnika:** 10.000 korisnika i 500 aktivnih pretplata.  
**Status:** aktivan cilj; brojevi nisu ostvareni niti su prognoza.  
**Operativni princip:** rast meriti kroz agregirane izveštaje prodavnica i
pretrage; ne uvoditi profilisanje dece, oglasne SDK-ove ili skriveno praćenje.

## Šta tačno brojimo

- Dok vlasnik ne potvrdi drugačiju definiciju, „korisnici“ se prate kroz
  kumulativna prva preuzimanja u Play Console-u i App Store Connect-u, uz
  odvojeno prikazane platforme i datumske opsege. To je merljiva aproksimacija,
  ne broj jedinstvenih osoba: ista porodica može imati više uređaja ili obe
  platforme.
- „500 pretplata“ znači 500 trenutno aktivnih, plaćenih pretplata, ne broj
  pokrenutih proba ni ukupan broj kupovina kroz vreme.
- Ne sabirati `1+` sa Google javne stranice, Apple preuzimanja iz drugog
  vremenskog prozora i aktivne platioce. Svaki izveštaj mora da navede izvor,
  definiciju i period.

## Kanal 1 — nemačka pretraga i roditeljski vodiči

Postojeći statički vodiči ciljaju nameru roditelja: nemačka abeceda i umlauti,
pisanje slova, prve reči, priče i nemački u svakodnevici. Održavati ih kao
korisne, originalne materijale; dodavati vežbu za štampu, kratke primere,
odgovore i jasnu vezu ka besplatnom delu aplikacije. Ne praviti mnoštvo tankih
stranica koje samo ponavljaju ključne reči.

Mesečno zabeležiti Google Search Console: indeksirane stranice, prikazi,
klikovi, CTR i upiti. Posle verifikacije vlasnika povezati Search Console i
pregledati koje stranice dovode roditelje; do tada se ne tvrdi da sajt ima
organski promet. Već postojeći sitemap i robots.txt su lokalno testirani, ali
slanje sitemap-a i status indeksacije nisu potvrđeni.

## Kanal 2 — konverzija na prodavnicama

- **Apple lokalizacija je prioritet pre eksperimenata.** Javni nemački App Store
  prikaz sadrži nemački opis, ali trenutno navodi „Sprache: Englisch“ i nema
  dovoljno ocena za prikaz pregleda. To je javni listing, ne dokaz o lokalizaciji
  unutar ASC-a; može zbuniti nemačke roditelje i otežati organsko otkrivanje.
  U lokalnom native bundle-u `CFBundleDevelopmentRegion` i
  `CFBundleLocalizations` već navode `de`, pa prvo treba proveriti/nadopuniti
  **nemačku storefront lokalizaciju u App Store Connect-u**, a ne naslepo menjati
  aplikacioni kod. Za nemački storefront koristiti postojeći paket
  `store-listing/apple/de-DE/` i posle objave ponovo potvrditi javnu stranicu.
  Javna stranica: [WortWelt — App Store DE](https://apps.apple.com/de/app/wortwelt/id6799439071).
- U Play Console-u testirati jednu lokalizovanu nemačku varijantu ikone,
  grafike i screenshot-ova, sa jasnim prikazom stvarne vrednosti aplikacije.
  Menjati samo mali broj elemenata po eksperimentu; primarna metrika je
  jedinstven klik za instalaciju, a rezultat preuzeti pre sledeće promene.
- U App Store Connect-u koristiti Product Page Optimization za poređenje
  ikone/screenshot-ova i beležiti impressions, product-page views, downloads,
  conversion rate i izvor preuzimanja. Nije moguće pokrenuti ili objaviti test
  bez pristupa vlasničkoj sesiji.
- Ne obećavati da je sve besplatno: prva tri sadržaja iz biblioteke su
  besplatna; Premium je mesečna pretplata, sa probom samo kada je konkretna
  prodavnica korisniku nudi. Cenu na uređaju prikazivati iz prodavnice.

Google navodi da eksperimenti lokalizovanih listinga mogu testirati grafiku i
tekst uz metriku instalacionih klikova: [Play Console eksperimenti listinga](https://support.google.com/googleplay/android-developer/answer/12053285?hl=en).
Apple podržava testiranje do tri alternativne varijante i izveštaje u App
Analytics: [App Store Product Page Optimization](https://developer.apple.com/app-store/product-page-optimization/).

## Kanal 3 — preporuke i relevantna uredništva

- Pozvati roditelje da podele besplatan nemački vodič; ne nuditi nagradu za
  pozitivnu ocenu niti tražiti kontakt deteta. Koristiti jedinstvene linkove
  prodavnica/UTM samo na spoljnim kampanjskim linkovima, bez in-app trackinga.
- Razgovarati sa nastavnicima, bibliotekama i nemačkim roditeljskim
  zajednicama kroz korisne besplatne materijale. Ne slati masovne poruke.
- Urednički predlog za Stiftung Lesen i neobavezujući upit Internet-ABC
  postoje u `ORGANIC_OUTREACH_2026-12-06.md`; nijedan nije poslat. Prvo
  proveriti prijem i moguću naknadu, pa tek onda tražiti odobrenje vlasnika.

## Mesečni kontrolni panel

| KPI | Izvor | Pravilo |
| --- | --- | --- |
| Prva preuzimanja po platformi i državi | Play Console / App Store Connect | Isti kalendarski mesec; bez sabiranja neuporedivih metrika |
| Listing prikazi → detalji → instalacije | Store analytics | Uporediti pre/posle listing eksperimenta |
| Organski web prikazi, klikovi, upiti | Search Console | Pristup i indeksacija moraju biti potvrđeni |
| Aktivne plaćene pretplate, nove pretplate, otkazi | Store subscription analytics | Probe prikazati odvojeno od plaćenih |
| Referral instalacije | Store source/referrer/campaign izveštaji | Samo ako prodavnica pripiše izvor; ne nagađati |

Apple App Analytics nudi izvore poput App Store Search, Web Referrer i App
Referrer, kao i konverziju preuzimanja sa stranice: [Apple App Analytics](https://developer.apple.com/app-store-connect/analytics/).
Google preporučuje koristan, pouzdan sadržaj namenjen ljudima umesto
optimizacije samo za tražilicu: [Google Search SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide).

### Početni Play baseline — 8. novembar do 5. decembar 2026.

Read-only Google Play Console Statistics, 28-dnevni opseg, segmentacija
„Sve zemlje/regioni” i Nemačka:

- „Publika koja je instalirala” pokazuje 1 uređaj većinu prikazanih dana i 2
  uređaja 4. decembra. Ovo je dnevna installed audience metrika, ne kumulativan
  broj osoba ili preuzimanja.
- „Posetioci (instaliranja)” i „Klikovi jedinstvenih korisnika za
  instaliranje” prikazuju po jedan događaj 25. novembra; ostali dani u
  izabranom 28-dnevnom opsegu imaju crticu. Uzorak je premali za zaključak o
  stabilnoj stopi konverzije.
- „Broj kupaca mesečno” nema prikazane vrednosti u posmatranom delu izveštaja;
  ovo ne dokazuje da nikad nije bilo transakcija niti daje tačan broj aktivnih
  pretplata. Za aktivne pretplatnike i neto prihod treba proveriti poseban
  Monetization/subscription izveštaj u Console-u.
- Dashboard prikazuje prosečnu ocenu kao `null`; nema dovoljno podataka da se
  potvrdi ocena. Ne tražiti recenzije od dece.

Ovo je početni signal da je pre svega potrebno povećati relevantne posete
Play listing-u, pre nego što se testiraju male promene konverzije.

## Ograničenja i sledeće proverljive radnje

1. **Naplata:** Play proizvod/plan/7-dnevna proba su u Play Console-u aktivni,
   ali stvarni checkout, restore i aktivni platioci nisu potvrđeni. Apple
   transakcija nije potvrđena zbog `authResult=FAILED`; Android test je
   onemogućen jer izolovani ADB daemon nije startovao.
2. **Distribucija:** raniji snapshot Play produkcije imao je dostupnost samo u
   AT/DE/CH; proveriti da li to i dalje važi pre očekivanja o međunarodnom rastu.
3. **Merenje:** WortWelt nema povezane društvene kanale u Metricool i nema
   potvrđenu Search Console vezu. Ne objavljivati ili povezivati naloge bez
   odgovarajućeg vlasničkog pristupa.
4. **Izdanje:** Render sajt prati stariju granu, a novi branch push trenutno
   blokira DNS ka `github.com`. Ne predstavljati lokalni SEO ili UI rad kao
   aktivan javni sajt dok deploy nije proverен.
5. **Apple ASO:** javni DE listing trenutno navodi engleski kao jedini jezik,
   iako su opis i aplikacija na nemačkom; nema dovoljno ocena. ASC login nije
   dostupan u ovoj sesiji, zato storefront lokalizacija nije menjana.

Nijedan broj korisnika ili pretplatnika se ne može obećati: rezultat zavisi od
stvarne distribucije, relevantnosti ponude, prodavničke konverzije i zadržavanja.
