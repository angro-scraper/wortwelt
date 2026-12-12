# WortWelt — javna store provera, 13. decembar 2026.

## Šta je provereno

- [Google Play javna stranica](https://play.google.com/store/apps/details?id=de.wortwelt.app)
  prikazuje `1+ Downloads`, dve slike, poslednje ažuriranje 25. oktobra 2026. i
  tekst da je „local speaking exercise“ dostupna uz roditeljsko odobrenje.
  Aktivna aplikacija nema govornu vežbu ni mikrofon; tvrdnja je zastarela i
  treba je ukloniti iz Play listing lokalizacije koja je javno prikazana.
- [App Store DE stranica](https://apps.apple.com/de/app/wortwelt/id6799439071)
  prikazuje nemački opis, ali `Sprache EN Englisch`. To može zbuniti nemačke
  porodice i loše predstavlja stvarni jezik proizvoda. Ažurirati lokalizaciju
  metapodataka u App Store Connect-u i zatim ponovo proveriti javni listing.
- Google-ov `1+` je prag javnog prikaza, ne tačan broj instalacija i ne broj
  aktivnih porodica. Ne može se koristiti kao precizan KPI ili prognoza.
- Store listing, opis probnog perioda ili lokalni billing testovi nisu dokaz
  da je kupovina uspešno naplaćena ili da postoje aktivni platioci.

## Play Console — konfiguracija pretplate

Read-only provera Play Console-a 13. decembra 2026. potvrdila je:

- aktivnu pretplatu `de.wortwelt.app.premium.monthly` i aktivni mesečni plan
  `premium-monthly` u 173 regiona;
- cenu za Nemačku `3,99 EUR` mesečno;
- aktivnu ponudu `trial-7d` u 173 od 173 dostupnih regiona, sa 7-dnevnim
  besplatnim probnim periodom za nove kupce koji ranije nisu imali ovu
  pretplatu.

Ovo potvrđuje konfiguraciju u Play Console-u, ne uspešan checkout, obnovu,
restore kupovine, stvarni broj platiša ili dostupnost u svakoj državi. Za to je
potreban Play-licenciran tester i aktuelni store-served build na uređaju.

Play Console istovremeno označava live kratki opis kao nepodoban za promociju
zbog en-crte umesto em-crte. Lokalni nemački predlog koji izbegava taj problem
je `Deutsch lernen: Buchstaben, Schreiben, Zahlen, Spiele und Geschichten.`
Nije unet u Console-u.

## Predlog korekcija

1. U Play Console-u ispraviti lokalizaciju koja se prikazuje na javnoj stranici:
   izbaciti „local speaking exercise“, zadržati tačan tekst o lokalnim audio
   snimcima i izostanku mikrofona. Nakon slanja proveriti javnu stranicu iz
   relevantnog storefront-a.
2. U App Store Connect-u potvrditi nemački app-information localization
   (language, name, subtitle, description, screenshots). Listing koji je samo
   crawl-ovan ne potvrđuje šta je sačuvano u ASC-u niti stanje predaje verzije.
3. Odvojeno od listinga, vlasnički tester treba da potvrdi stvarnu pretplatu:
   podobnost za sedmodnevnu probu, prikaz cene iz prodavnice, početak kupovine,
   obnavljanje stanja i restore. Potrebni su aktuelni potpisani i store-served
   buildovi i odgovarajući Play/App Store sandbox nalog; simulacioni unit test
   to ne potvrđuje.

## Ograničenja provere

Javne stranice su read-only izvori. App Store Connect izmene, tačni
install/download izveštaji, aktivni platioci i transakcije nisu potvrđeni ovim
auditom. Za njih je potrebna vlasnička sesija i namenski tester uređaj.
