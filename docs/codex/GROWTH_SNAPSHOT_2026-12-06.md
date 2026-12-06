# WortWelt — početni snapshot organskog rasta

**Datum očitavanja:** 2026-12-06  
**Cilj:** 10.000 korisnika i 500 aktivnih plaćenih pretplata  
**Status:** cilj aktivan; brojke nisu potvrđene

**Dodatno javno očitavanje:** 2026-12-06, direktni Google Play i App Store listingi.

| Pokazatelj | Apple | Google Play | Zbir / napomena |
| --- | ---: | ---: | --- |
| Prva preuzimanja / first-time downloads | 17, poslednjih 90 dana (App Store Connect) | Nepoznato kao ukupna vrednost; Play prikazuje `+1` istraživačkih akvizicija za 90 dana | Ne sabirati: metrike i pouzdanost nisu iste |
| Javno prikazana ukupna preuzimanja | Nije javno prikazano | `1+` | Gruba donja oznaka, ne broj korisnika |
| Aktivni uređaji, poslednjih 30 dana | Nepoznato | Nepoznato — nije očitan odgovarajući KPI | Ne sabirati bez istog perioda i definicije |
| Aktivne plaćene pretplate | `Not Enough Data` u App Store Connect-u | Broj kupaca nedostupan; premium-device buyer conversion 0% | Nema potvrđenog aktivnog kupca; 500 ostaje cilj |
| Aktivne besplatne probe | Nepoznato | Nepoznato — ponuda je aktivna, ali broj korišćenja nije očitan | Voditi odvojeno od plaćenih pretplata |
| Store listing → instalacija konverzija | 1,09% dnevni prosek (90 dana; 51 product-page view) | Dashboard prikazuje 100% bez vidljivog imenitelja; ne koristiti kao pouzdanu stopu | Apple broj je konzolna metrika; ne porediti direktno s Play prikazom |
| Javno prikazana mesečna ponuda | App Store prikazuje „WortWelt Premium“ za 3,99 €; opis navodi probu 7 dana | Google Play cena nije nezavisno proverena u ovom očitavanju; aktivan base plan i trial u konzoli | Javni prikaz ponude ne dokazuje kupovinu ili entitlement |
| Search Console impresije / klikovi | Nepoznato | Nije primenljivo | Search Console nije potvrđen |
| Društveni organski doseg / link klikovi | Nije mereno | Nije mereno | Metricool brend nema povezanu mrežu |
| Javni App Store rejting | Još nema dovoljno ocena za pregled | — | Ne tražiti ocene od dece; porodice po pravilima store-a |

## Tumačenje

- `1+` nije ni 1 korisnik tačno ni broj aktivnih instalacija. Ne računati ga kao
  početni broj za 10.000.
- Ne računati probne periode u 500 plaćenih pretplata.
- Google Play Console je dostupan. U izveštaju za poslednjih 28 dana je izabran
  pokazatelj „publika koja je instalirala“, segment Nemačka; tabela ima 27
  dnevnih redova. U vidljivom delu su 4. decembra 2, a 3. decembra 1. Ovo nije
  ukupno preuzimanje niti jedinstveni broj korisnika i ne sme se predstavljati
  kao takav.
- Google Play Console prikazuje aktivan mesečni osnovni paket
  `premium-monthly` i aktivnu ponudu `trial-7d`, svaki u 173 zemlje/regije.
  To potvrđuje konfiguraciju proizvoda, ne izvršenu kupovinu, dostupnost
  naplate korisniku niti broj aktivnih pretplata/proba.
- Javni Apple listing prikazuje verziju 1.2 (25. oktobar), IAP „WortWelt
  Premium“ za 3,99 € i opis koji navodi 7 dana besplatno. Listing trenutno
  navodi iOS 15+, dakle ranije ITMS upozorenje o minimumu 14.0 više se ne
  odražava u javnom zahtevu za kompatibilnost. Ovo ne potvrđuje transakciju,
  restore niti broj pretplatnika. Apple Analytics je naknadno očitan: 17
  first-time downloads u 90 dana, a pretplatnički/payer KPI-jevi su `Not Enough Data`.
- Apple listing i dalje prikazuje jezik kao „EN Englisch“, iako je opis na
  nemačkom, a prikazuje i da nema dovoljno ocena za pregled. To su prioriteti
  za ASO/localization i vidljiv društveni dokaz; korekcija zahteva vlasnički
  App Store Connect pristup i nije automatski primenjena.
- Direktni Google Play listing za `de.wortwelt.app` javno prikazuje `1+`
  preuzimanja, datum ažuriranja 25. oktobar 2026. i potvrde developera „No
  data shared with third parties“ / „No data collected“. Oznaka `1+` je širok
  prag, ne tačan broj ljudi; za analitiku korisnika i dalje treba Play Console.
  Javni opis na dohvaćenom engleskom storefront-u ne potvrđuje kako izgleda
  nemačka lokalizacija listinga.
- Isti engleski Google Play opis i dalje obećava lokalnu vežbu govora posle
  roditeljskog odobrenja, ali trenutni kod/testovi potvrđuju da `VoicePractice`
  ne postoji i da se ne traži mikrofon. To je konkretna neusklađenost store
  teksta sa proizvodom; ispravljen engleski predlog je dodat u
  `docs/codex/STORE_LISTING_DRAFT.md`, a vlasnik treba da ga unese u Play Console.
- Apple App Store Connect trenutno prikazuje verziju 1.2 kao `Ready for
  Distribution`, vezanu za build 7; release je podešen na automatsko puštanje
  6. decembra u 19:00 po lokalnom vremenu. To je status konzole, ne dokaz da je
  korisnik već instalirao novu verziju niti da checkout radi.
- TestFlight build 7 nema prikazane testere/instalacije; njegov build metadata
  navodi `Localizations: English`. Git istorija pokazuje da su lokalni Xcode
  `developmentRegion=de` i `CFBundleLocalizations=de` dodati tek 5–6. decembra,
  posle builda 7 od 25. oktobra. Dakle taj binar ne može sadržati ispravku;
  sledeći novi build mora je potvrditi pre zaključka da je jezik popravljen.
- Apple checkout i dalje nije testiran na sandbox/TestFlight iOS uređaju.
  Google Play za poslednjih 28 dana prikazuje prihod 0,00 EUR i 0% premium
  conversion; lokalni ADB pokušaj nije uspeo da podigne daemon, pa nema uređajskog
  checkout dokaza ni za Android. Unit testovi ne zamenjuju prodavničku kupovinu.
- Bez Search Console-a, izveštaja akvizicije i povezanog društvenog kanala
  stopa rasta/konverzije ostaje nepoznata.
- Javni store listingi potvrđuju da su aplikacije prisutne, ne da kupovina radi
  ili da pretplata ostaje aktivna.

## Izvori

- Google Play javni listing: https://play.google.com/store/apps/details?id=de.wortwelt.app
- App Store javni listing: https://apps.apple.com/de/app/wortwelt/id6799439071
- Direktno javno očitavanje oba listinga 2026-12-06: Play `1+` oznaka, bez
  podataka o tačnom broju korisnika; App Store jezik „EN Englisch“, iOS 15+,
  bez dovoljnog broja ocena za pregled i oferta 7 dana + 3,99 € mesečno.
- WortWelt landing: https://wortwelt.onrender.com/deutsch-lernen/
- Google Play Console: WortWelt aplikacija `de.wortwelt.app`, developerski
  dashboard i izveštaj za poslednjih 28 dana, očitano 2026-12-06.
- Google Play Console: proizvod pretplate, osnovni paket i probna ponuda,
  očitano 2026-12-06.
- Apple App Store Connect Analytics: 17 first-time downloads, 2,3k impressions,
  51 page views i 1,09% daily-average conversion u poslednjih 90 dana; payer KPI
  `Not Enough Data`, očitano 2026-12-06.
- Javni Apple listing očitan preko web alata 2026-12-06: verzija 1.2,
  in-app purchase „WortWelt Premium“ 3,99 €, opis sa 7-dnevnom probom,
  storefront language „EN Englisch“.

## Sledeće očitavanje

Ponoviti 2027-01-06 iz pravilnih App Store Connect / Play Console profila i
Search Console-a; upisati svaku izvornu metriku, period, region i definiciju.
Ako vlasnički nalog i dalje nije dostupan, ostaviti `Nepoznato` i evidentirati
koji profil/permission nedostaje.

## Dopuna posle direktnog Play Console očitavanja — 2026-12-06

- Produkcioni kanal je aktivan i 100% uveden. Najnovije izdanje je
  `WortWelt 1.3`, objavljeno 28. oktobra 2026, `versionCode 6`, target API 36.
  Play Console za release/kanal prikazuje **2 instaliranja** i samo **3 zemlje**:
  Austriju, Nemačku i Švajcarsku. To je konkretan trenutni indikator, ne broj
  jedinstvenih korisnika niti aktivnih uređaja.
- Kontrolna tabla za akvizicije, prva otvaranja i mesečno aktivne uređaje i
  dalje prikazuje `-`; ne mogu se izvesti pouzdani ukupni korisnici niti
  konverzija. Cilj 10.000 se ne može meriti samo javnim Play `1+` podatkom.
- Google Play pretplata `de.wortwelt.app.premium.monthly` ima aktivan mesečni
  plan `premium-monthly` i aktivnu `trial-7d` ponudu, oba u 173/173 teritorije.
  Nemačka cena je 3,99 EUR/mesec (prikazan PDV 19%). Probna ponuda traje 7 dana
  i kriterijum joj je da korisnik ranije nije imao ovu pretplatu. Ovo potvrđuje
  Store konfiguraciju, ali ne prodaju, broj proba niti uspešan checkout.
- Važna razlika za organski rast: plan naplate jeste raspoloživ u 173 teritorije,
  ali proizvodna aplikacija je ciljano dostupna samo u tri DACH tržišta. Zato
  instalacije iz ostalih regiona nisu ostvarive preko Play prodavnice dok se
  distribucija app-a ne proširi. Proširenje app dostupnosti nije urađeno.
- Produkcioni `versionCode 6` poklapa se sa sačuvanim lokalnim AAB-om od
  25. oktobra koji nema product ID u web assetima, ali Play bundle hash nije
  upoređen. To je snažan rizik da live binary ne sadrži kupovni tok, ne konačan
  dokaz identičnog paketa. Novi potpisani kandidat `versionCode 7 / 1.4` sa
  product ID-om nije uploadovan u Play.
- WortWelt Play Store AVD postoji u `.qa-android-avd-codex`, ali ADB server nije
  uspeo da se pokrene ni na namenskom portu. Lokalni log navodi da x86_64
  emulator zahteva hardversku akceleraciju i upućuje na Hyper-V / Windows
  Hypervisor Platform. Nijedan drugi projekat/emulator nije diran; licencni
  checkout nije testiran.
- Direktni App Store Connect ekran pretplatne grupe u ovoj proveri učitao je
  samo prazan glavni sadržaj. Status/checkout i Apple pretplatni brojevi nisu
  sveže potvrđeni. Nema sandbox transakcije.
- Metricool `getBrandSettings` vratio je da brend nema povezanu društvenu mrežu;
  objave i organski social reach ne postoje u Metricool-u. Nije objavljen post.

## Ponovna javna listing provera — 2026-12-06

- Direktni javni Google Play listing i dalje prikazuje `1+` preuzimanja i opis
  koji obećava „local speaking exercise after parental approval”. To je u
  neskladu sa aplikacijom, koja ne koristi mikrofon; gotov ispravljen tekst je
  u `docs/codex/STORE_LISTING_DRAFT.md`, ali Console listing nije izmenjen.
- Javni Apple listing u nemačkom storefront-u prikazuje „Sprache EN Englisch”,
  iako je opis na nemačkom. App Store strana prikazuje Premium po 3,99 €,
  sedmodnevnu probu, iOS/iPadOS 15+ i nedovoljno ocena za rezime. Ovo su
  listing podaci, ne uspešan checkout ni pretplatnički KPI.
- Rast prioritet: vlasnik treba da ažurira netačnu Play funkciju i nemačku
  lokalizaciju App Store metapodataka; posle obrade proveriti javne stranice.
  Organski sadržaj već vodi ka obe prodavnice, ali nema Search Console podataka
  da bi se rangiranje, klikovi ili konverzija pripisali tim vodičima.
- Javni izvori ponovnog očitavanja: [Google Play](https://play.google.com/store/apps/details?id=de.wortwelt.app)
  i [App Store DE](https://apps.apple.com/de/app/wortwelt/id6799439071).
- Search Console je sada otvoren direktno pod prijavljenim Google nalogom, ali
  URL-prefix property `https://wortwelt.onrender.com/` vraća „nemate pristup ovom
  proizvodu” i nudi verifikaciju vlasništva. To potvrđuje da SEO upiti, klikovi,
  impresije i indeksacija nisu dostupni ovom nalogu. Verifikacija nije pokrenuta;
  potreban je vlasnikov korak u Google-u.

## Novije direktno javno očitavanje — 2026-12-06

- Google Play UI prikazuje WortWelt, `1+ Downloads`, poslednje ažuriranje
  25.10.2026, dva screenshota, developer `Amia Technologies`, i deklaracije
  „Keine Daten erhoben“ / „Keine Daten werden mit Drittunternehmen geteilt“.
  Kratki opis glasi „Deutsch für Kinder: Buchstaben, Schreiben, Spiele,
  Geschichten – ohne Werbung.“ Ovo je bolji/noviji dokaz od ranijeg tekstualnog
  indeksnog očitavanja koje je navelo govornu vežbu.
- Puna Play sekcija „Über diese App“ nije uspela da se otvori tokom ovog
  očitavanja, pa tvrdnju o mikrofonu u punom opisu treba smatrati
  **nepotvrđenom**, ne već ispravljenom. Raniji zapis ostaje istorijski trag,
  ali nije dokaz trenutnog punog teksta.
- Direktna nemačka App Store stranica prikazuje verziju 1.2 (25. oktobar),
  iOS/iPadOS 15+, IAP `WortWelt Premium` po 3,99 €, sedmodnevnu probu opisanu u
  metapodacima, jezik `EN Englisch` i nedovoljno ocena za rezime. Ovo potvrđuje
  javni listing i ponudu, ne kupovinu ili aktivne pretplate.
- Play `1+` ostaje samo širok javni prag. Broj korisnika, store conversion,
  aktivne probe i plaćene pretplate nisu javno očitani; cilj 10.000/500 ostaje
  bez pouzdane početne vrednosti.
- Izvori: https://play.google.com/store/apps/details?id=de.wortwelt.app&hl=de
  i https://apps.apple.com/de/app/wortwelt/id6799439071.

## Play Console i App Store Connect metrike — 2026-12-06

**Google Play, poslednjih 28 dana:** 12 pregleda na uređaju (-48% prema
prethodnom periodu); device acquisitions, first opens, mesečno aktivni uređaji
i 7-day retention su nedostupni. Konzola dodatno prikazuje istraživački broj
akvizicija korisnika `+1` za poslednjih 90 dana. Store listing konverzija je
prikazana kao 100%, ali bez dostupnog imenitelja u tom dashboard-u, pa nije
stabilna stopa za planiranje.

**Google Play monetizacija, poslednjih 28 dana:** ukupan prihod 0,00 EUR;
broj aktivnih mesečnih kupaca je `-`/nedostupan; premium-device buyer conversion
0%; otkazivanja 0. Konfigurisan je jedan subscription proizvod. Aktivna ponuda i
plan ne dokazuju nijednu stvarnu naplatu.

**Google Play produkcija:** izdanje WortWelt 1.3, `versionCode 6`, objavljeno
28. oktobra, 100% rollout, dostupno u 3/3 konfigurisane zemlje. Release prikazuje
dostupnost za 2 korisnika. Zatvoreni test nema 1.4 kandidat; aktivni su stari
trackovi iz septembra i jedan bez izdanja. Lokalni kandidat 1.4 / `versionCode
7` nije vidljiv kao objavljeno test izdanje.

**Sveža provera kanala:** ciljana tržišta produkcije su Austrija, Nemačka i
Švajcarska. Pretplata je konfigurisana u 173 regiona, ali to ne povećava
raspoloživost same aplikacije. Play početni pregled trenutno prikazuje `-` za
akvizicije, prihod i aktivne mesečne uređaje; release ekran prikazuje 2
instalacije za verziju 1.3. To su različiti prikazi/metrike i ne treba ih
izjednačavati sa brojem jedinstvenih korisnika ili kupaca.

**Apple, poslednjih 90 dana:** 17 first-time downloads, 2,3k impressions, 51
product-page view, conversion rate 1,09% (daily average) i 13 updates. Proceeds,
paying users, in-app purchases, active/paid subscription plans, offer starts i
MRR su `Not Enough Data`. Ova oznaka ne dokazuje tačnu nulu, ali ne pruža dokaz
pretplatnika ni kupovine.

Ne sabirati Play `+1` akviziciju i Apple `17` first-time downloads kao „18
korisnika“: periodi, definicije i korisničke jedinice se razlikuju. Trenutni
merljivi napredak je daleko ispod cilja i nema potvrđenih aktivnih plaćenih
pretplata.

**Apple Search izvori, 6. sep–4. dec 2026:** od 17 first-time downloads,
12 su pripisani App Store Search, 3 App Store Browse, 1 App Referrer i 1
Unavailable. Za product-page views po izvoru dashboard prikazuje `-`. Search je
daleko najveći vidljivi organski izvor; prioritet je nemačka App Store
lokalizacija i relevantni Search keywords, zatim ponovno merenje.
