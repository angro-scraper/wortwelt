# WortWelt — javni listing snapshot

Provera javnih listinga: 5. decembar 2026. Ovo su javno vidljivi podaci, ne
izvoz iz konzola vlasnika. Preuzimanja nisu isto što i aktivni korisnici.

## Google Play

- Listing: `https://play.google.com/store/apps/details?id=de.wortwelt.app`
- Javna stranica prikazuje `1+ Downloads`; to je samo donja granica, ne broj
  instalacija, jedinstvenih korisnika ili aktivnih korisnika.
- Javni opis još navodi: “A local speaking exercise is only available after
  parental approval.” To je zastarelo i protivreči aplikaciji i lokalnom
  listing tekstu, koji kažu da nema govorne vežbe ni mikrofona.
- Javna stranica prikazuje ažuriranje 25. oktobra 2026. i changelog o vizuelnoj
  avanturi. Tačan broj aktivnih pretplata, probnih korišćenja i prihod nije
  javno prikazan.

## App Store

- Listing: `https://apps.apple.com/de/app/wortwelt/id6799439071`
- Javna stranica prikazuje verziju 1.2 (25. oktobar), IAP `WortWelt Premium`
  po 3,99 €, 7-dnevnu ponudu u opisu, cenu mesečno u Nemačkoj i bez prikupljenih
  podataka prema deklaraciji developera.
- Apple listing prikazuje iOS/iPadOS 15+ i nema recenzija dovoljno za rezime.
- Javni listing navodi jezik `English`, dok je sadržaj za Nemačku na nemačkom;
  iOS `CFBundleDevelopmentRegion` i Xcode `developmentRegion` lokalno su
  postavljeni na `de`, ali App Store Connect još javno prikazuje `English`.
  Metadata listinga treba ispraviti u App Store Connect-u i proveriti posle
  Apple obrade; promena bundle jezika sama po sebi nije promenila listing.
- Aktivan broj instalacija/korisnika, konverzija i pretplatnika nije moguće
  zaključiti iz javnog listinga.

## Polazno stanje cilja

| Metrika | Proverljiv snapshot | Napomena |
|---|---:|---|
| Google Play preuzimanja | 1+ | javni prag, nije tačan broj |
| Apple ocene/recenzije | nedovoljno za rezime | ne znači nužno nula korisnika |
| aktivni korisnici (30 dana) | nepoznato | traži Play Console/App Store Connect |
| aktivne plaćene pretplate | nepoznato | traži vlasničke izveštaje |
| transakcija uspešno testirana | nije potvrđeno | potrebna test kupovina na uređaju |

## Akcija za listing

Sledeće ažuriranje Google Play opisa treba ukloniti govornu vežbu i dodati
jasno „kein Mikrofonzugriff”. Lokalni opis u `store-listing/google-play/de-DE/
full-description.txt` već je ispravan; javna konzola još nije ažurirana ovom
proverom. Ne tvrdimo da je tekst ispravljen dok se listing javno ne osveži.

## Izvori

- Google Play javni listing, proveren 2026-12-05.
- Apple App Store javni listing, proveren 2026-12-05.

## Provera pretplata — 6. decembar 2026.

- Apple listing javno prikazuje WortWelt Premium kao In-App Purchase, cenu
  3,99 € u Nemačkoj i 7-dnevnu probu u opisu. Google Play listing je javno
  dostupan. To potvrđuje vidljivost listinga/proizvoda, ne uspešnu transakciju.
- WortWelt kod koristi isti proizvod `de.wortwelt.app.premium.monthly`, učitava
  cenu i probni period iz prodavnice i implementira kupovinu, pending/otkazano/
  neuspešno stanja i restore. `npm test -- --reporter=dot --maxWorkers=1
  --no-file-parallelism` prošao je: 13 fajlova, 82 testa; `npm run typecheck`
  prošao je.
- Nije potvrđena stvarna sandbox/production transakcija ni na Google Play-u ni
  na Apple-u. Android emulator nije dostupan: `adb devices -l` prijavio je da
  ADB daemon ne može da se pokrene. IPA/AAB lokalni buildovi su od 25. oktobra,
  pa nisu dokaz trenutnog koda.
- Rizik za proveru/fix: lokalni native gateway odmah poziva
  `transaction.finish()` u `approved` handleru, nema konfigurisan receipt
  validator i posle `store.update()` odmah proverava `store.owned()`. Uputstvo
  plugin-a upozorava da bez validacije `owned()` može ostati `false` zavisno od
  platforme. To može objasniti pending/restore problem, ali se ne može
  proglasiti uzrokom bez store sandbox testa. Izvor:
  https://github.com/j3k0/cordova-plugin-purchase/blob/master/api/classes/CdvPurchase.Store.md
- Da bi se status potvrdio: Play license tester + uređaj/emulator sa Play
  Store-om za kupi/proba/otkaži/restore; TestFlight sandbox Apple nalog + iPhone
  ili iPad za isti tok. Ne koristiti pravu naplatu za test.
- Organski cilj ostaje 10.000 korisnika i 500 aktivnih pretplata. Trenutna
  javna metrika je samo `1+ Downloads` na Google Play-u; broj korisnika i
  aktivnih pretplata je nepoznat i zahteva agregatni izvoz iz konzola.

## Novije javno očitavanje — 6. decembar 2026.

- Play UI: `1+ Downloads`, update 25.10.2026, dve slike, developer
  `Amia Technologies`, kratki opis bez mikrofona/govorne vežbe i deklaracije
  „Keine Daten erhoben/geteilt“. Neuspelo je otvoriti celu sekciju opisa, zato
  ranije pronađena tvrdnja o govornoj vežbi nije potvrđena kao trenutni javni
  tekst.
- App Store DE: verzija 1.2 (25. oktobar), iOS/iPadOS 15+, 3,99 € IAP,
  sedmodnevna proba u opisu, jezik English. Nema dovoljno ocena za rezime.
- Nijedan javni listing ne pokazuje broj aktivnih pretplatnika niti validira
  checkout. `1+` nije merilo cilja 10.000 korisnika.
- Provereno: https://play.google.com/store/apps/details?id=de.wortwelt.app&hl=de
  i https://apps.apple.com/de/app/wortwelt/id6799439071.

## Live re-check — 10. decembar 2026.

- Javni Google Play prikaz u US-English storefront-u i dalje sadrži tvrdnju
  „A local speaking exercise is only available after parental approval”. To je
  neistinito za trenutnu aplikaciju i u suprotnosti je sa izjavom da se podaci
  ne prikupljaju. Dodata je odvojena, potpuna `en-US` lokalizacija kao lokalni
  predlog, nije poslata u konzolu.
- Javni Apple DE prikaz i dalje označava jezik kao `EN Englisch`, iako su opis i
  funkcije nemački. Potrebna je promena primarnog jezika/listing lokalizacije u
  App Store Connect-u i nova javna provera nakon obrade.
- Javni Play prikaz je `1+ Downloads`; to je prag prikaza, ne broj korisnika.
  Apple navodi da nema dovoljno ocena za pregled. Aktivni korisnici i plaćene
  pretplate ostaju nepoznati; listing ne dokazuje kupovinu.
- Izvor: https://play.google.com/store/apps/details?id=de.wortwelt.app i
  https://apps.apple.com/de/app/wortwelt/id6799439071 (javno provereno
  10.12.2026).
