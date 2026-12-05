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
  lokalni App Store materijali postoje u `de-DE` i `sr-Latn`, ali iOS
  `CFBundleDevelopmentRegion` i Xcode `developmentRegion` trenutno su `en`.
  Ovo je lokalizacijski nesklad koji treba ispraviti i validirati novim iOS
  buildom; nije menjano u ovoj proveri.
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
