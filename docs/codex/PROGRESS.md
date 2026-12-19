# WortWelt release readiness

## 2026-12-06 — roditeljsko deljenje landing stranice

- Organski funnel je imao javnu roditeljsku landing stranicu i store CTA, ali
  nije imao direktan način da roditelj podeli vodič sa drugom porodicom.
- Test-first: dodat test deljenja koji je prvo pao jer stranica nije imala
  `data-share-wortwelt`; implementirana je progresivna Web Share/clipboard
  akcija sa `aria-live` povratnom porukom. Dugme je skriveno kada browser ne
  podržava nijedan način deljenja. Ne šalju se analitika, podaci o detetu,
  tracking parametri niti se automatski otvara spoljna aplikacija.
- `npm test -- --run src/organicMetadata.test.ts` — 19/19 prošlo posle izmene
  (pre izmene 18 prošlo, novi test pao); `npm test -- --run` — 14 fajlova,
  105/105 prošlo; `npm run build` — prošao; `git diff --check` — prošao.
- Promena je lokalna u `static/deutsch-lernen/index.html`; nije deployovana na
  Render, pa javni posetioci još nemaju novo dugme. Objavljivanje sa ove grane
  bi aktiviralo zaseban Codemagic iOS upload workflow; nisam pokretao taj
  upload bez potvrđenog native billing checkout-a.
- Metricool ponovno očitanje i dalje javlja da brand nema povezanu društvenu
  mrežu. Javno indeksiranje stranica nije potvrđeno Search Console-om. Dakle,
  dugme je pripremljeno za organsko preporučivanje, ali još nema dokaz o
  deljenjima, dosegu, korisničkom rastu ili pretplatama.

## 2026-12-06 — Play ponuda za probu i stanje billing dokaza

- Direktna Play Console provera: `de.wortwelt.app.premium.monthly` ima aktivan
  mesečni osnovni paket `premium-monthly` i aktivnu ponudu `trial-7d`, oba u
  173/173 zemalja/regiona. Ponuda je za nove korisnike koji ranije nisu imali
  ovu pretplatu i sadrži besplatnu probu od 7 dana. Ovo je konfiguracija u
  konzoli, ne dokaz uspešnog checkout-a.
- Reprodukcija billing rizika: Cordova Purchase `getOffer()` može vratiti prvi
  plan iz prodavnice; ako je osnovni plan pre trial ponude, aplikacija može
  prikazati/kupiti pogrešan offer. Test je prvo dodat i pao jer
  `selectStoreOffer` nije postojao. Implementiran je izbor Play ponude sa
  fazom `FreeTrial`, a kupovina i prikaz sada koriste isti offer; Apple
  zadržava podrazumevani StoreKit offer.
- `npm test -- --run` — 14 fajlova, 104/104 testa prošla;
  `npm run cap:sync` — build prošao i Cordova Purchase plugin sinhronizovan u
  Android/iOS omote; `git diff --check` — prošao. Sync nije objavio binar niti
  ga je instalirao na uređaj.
- `android/gradlew.bat assembleDebug --offline` nije stigao do Gradle build-a:
  potrebna distribucija Gradle 8.11.1 nije u lokalnom wrapper cache-u, a host
  nema mrežni DNS pristup (`UnknownHostException: services.gradle.org`). Nisu
  uklanjani nastali cache fajlovi.
- iOS App Store Connect provera je preusmerena na Apple prijavu. Nije unošen
  nalog niti su menjana podešavanja. Kod ima funkcionalne privacy/EULA linkove
  u pretplatnom prikazu i testove za njih, ali ova provera ne potvrđuje da je
  build sa tim linkovima odobren ili dostupan u prodavnici.
- Android stvarna kupovina/restore i Apple Sandbox/TestFlight kupovina/restore
  i dalje nisu provereni. Dokazi ostaju samo: Play plan/ponuda aktivni, lokalna
  logika testirana. Ne tvrditi da probni period ili naplata rade na uređaju.
- Organski rast: javna landing stranica `/deutsch-lernen/` je direktno
  proverena, sa linkovima ka Android/iOS prodavnicama i roditeljskim sadržajem.
  Metricool brend nema povezanu društvenu mrežu, pa nema objavljenih organskih
  postova ni merenja dosega. Polazni Play/Apple brojevi ostaju oni u
  `GROWTH_SNAPSHOT_2026-12-06.md`; cilj 10.000 korisnika i 500 plaćenih
  pretplata nije ostvaren niti se trenutni napredak može precizno potvrditi.

## 2026-12-05 — iOS jezik usklađen sa nemačkim proizvodom

- Javni App Store listing je prikazivao `English`, dok je sadržaj i lokalni
  listing namenjen nemačkom tržištu. iOS plist `CFBundleDevelopmentRegion` i
  Xcode `developmentRegion` promenjeni su iz `en` u `de`; Xcode `knownRegions`
  sada uključuje `de` umesto `en`.
- `npm test -- --reporter=dot --maxWorkers=1 --no-file-parallelism src/codemagic.wortwelt.test.ts`
  — 4/4 prošlo; `npm run typecheck` — prošao; `git diff --check` — prošao.
- Xcode/Codemagic build nije pokrenut ovom lokalnom izmenom; javni jezik App Store
  Connect listinga neće biti potvrđen dok se ne podigne novi iOS build i proveri
  javna stranica.

## 2026-12-05 — regresija za neuspešan Premium restore/kupovinu

- Dodati su testovi koji potvrđuju da neuspešan restore i billing greška ne
  dodeljuju Premium entitlement.
- `npm test -- --reporter=dot --maxWorkers=1 --no-file-parallelism src/services/subscriptions.test.ts`
  — 6/6 prošlo.
- Ovo je dokaz za lokalnu entitlement logiku, ne za stvarnu StoreKit/Play Billing
  transakciju. Sandboxed/live purchase i aktivni subscriber brojevi ostaju
  nepotvrđeni.

## 2026-12-05 — četiri nemačka roditeljska vodiča

- Dodati su `/deutsches-alphabet/`, `/erste-deutsche-woerter/`,
  `/buchstaben-schreiben/` i `/deutsche-geschichten/`; vodiči su međusobno
  povezani, daju aktivnosti van aplikacije i linkuju ka privacy/support i Play.
- Sitemap sadrži početnu, landing i četiri vodiča; privatne React rute nisu
  uvrštene.
- `npm test -- --reporter=dot --maxWorkers=1 --no-file-parallelism src/organicMetadata.test.ts`
  — 9/9 prošlo.
- `npm run build` — prošao; PWA precache sadrži 19 statičkih unosa;
  `git diff --check` — prošao.
- Render nije deploy-ovan, pa indeksacija i saobraćaj još nisu potvrđeni.

## 2026-12-05 — vodiči za organsku pretragu

- Dodati su nemački roditeljski vodiči `/deutsches-alphabet/` i
  `/erste-deutsche-woerter/`, sa konkretnim kućnim aktivnostima, internim
  povezivanjem, canonical URL-ovima i Google Play CTA.
- Sitemap sada navodi oba statička vodiča; nijedna lična/profilna app ruta nije
  izložena za indeksiranje.
- `npm test -- --reporter=dot --maxWorkers=1 --no-file-parallelism src/organicMetadata.test.ts`
  — 7/7 prošlo.
- `npm run build` — prošao; PWA precache sada uključuje statičke vodiče;
  `git diff --check` — prošao.
- Nije bilo Render deploy-a; javna indeksacija i saobraćaj još nisu izmereni.

## 2026-12-05 — organska landing stranica

- Dodati su nemački SEO metapodaci, structured data za aplikaciju, `robots.txt`, sitemap i samostalna roditeljska stranica `/deutsch-lernen/` sa direktnim Google Play linkom.
- Javni Google Play listing je proverljiv i prikazuje WortWelt; Apple listing u ovom koraku nije nezavisno potvrđen i zato nije dodat CTA.
- Test-first: SEO testovi su prvo padali na nedostajućem canonical/OG, sitemap i landing sadržaju, pa su dodati odgovarajući resursi.
- `npm test -- --reporter=dot --maxWorkers=1 --no-file-parallelism src/organicMetadata.test.ts` — 5/5 prošlo.
- `npm run build` — prošao; `git diff --check` — prošao.
- Promena je lokalna; Render deploy i Apple transakcija nisu urađeni. Nema potvrđene početne metrike korisnika ili aktivnih pretplata.

## 2026-12-05 — zaštita native paketa pretplate

- Reprodukcija: lokalni Android AAB od 25. oktobra i kopirani web paket nisu sadržali `de.wortwelt.app.premium.monthly`; običan `npm run cap:sync` ranije nije uključivao `VITE_COMMERCE_ENABLED`.
- Dodat je regresioni test koji je prvo pao jer zaštitni native build nije postojao. `cap:sync` sada uvek postavlja native commerce prekidač i prekida sinhronizaciju ako izlazni JavaScript ne sadrži ID pretplate. Obični web `npm run build` ostaje bez kupovine.
- `npm test -- --reporter=dot scripts/native-build-env.test.mjs` — 3/3 prošlo.
- `npm run cap:sync` — prošlo; novi Android web asset `index-aGlrglr3.js` sadrži ID pretplate; Capacitor je prijavio Android/iOS purchase plugin.
- `npm test -- --reporter=dot` — paralelni Vitest radnici su istekli pri startu (12 timeout grešaka); to nije prolaz.
- `npm test -- --reporter=dot --maxWorkers=1 --no-file-parallelism` — 12 fajlova, 70/70 testova prošlo.
- `android/gradlew.bat bundleRelease` — nije prošao: Gradle wrapper nema dozvolu za `.zip.lck` u korisničkom cache-u van dozvoljenog radnog foldera. Novi AAB, store transakcije i javno izdanje nisu potvrđeni.
- Cilj organskog rasta je 10.000 korisnika i 500 aktivnih pretplata. Polazne vrednosti iz prodavnica još nisu proverene; nijedna promotivna objava ili plaćeni oglas nisu pokrenuti ovim korakom.

## 2026-10-25 — priprema javnog izdanja

- App Store Connect prikazuje iOS 1.1 kao `Ready for Distribution`, pa je sledeća verzija podignuta na 1.2 (build 7). Codemagic izvorni workflow ostaje upload-only; javna prijava se obavlja kroz App Store Connect nakon uspešnog builda.
- Google Play pretplata `de.wortwelt.app.premium.monthly`: aktiviran je mesečni osnovni plan; u Nemačkoj prikazana cena iznosi 3,99 EUR. Sedmodnevna probna ponuda `trial-7d` bila je aktivna. Cene i dostupnost u drugim regionima zahtevaju zasebnu proveru.
- Nova Android produkciona verzija 1.3 (versionCode 6) otvorena je kao nacrt; AAB još nije otpremljen u trenutku ovog zapisa. Ne proglašavati izdanje objavljenim bez potvrde Play Console.
- Verifikacija posle podizanja iOS verzije: `npm test -- --reporter=dot` — 11 fajlova, 67 testova prošlo; `npm run typecheck` — prošlo; `npm run build` — prošlo; `git diff --check` — prošlo (samo LF/CRLF upozorenja).
- Codemagic build #9 je odbijen pri uploadu jer je koristio iOS 1.1 koji je već odobren. Commit `7175a6c` sa iOS 1.2/build 7 je push-ovan, a novi Codemagic build `6ade1ba14a72334e32e508ae` pokrenut.
- Play Console je odbio prvi Android AAB jer je minSdk bio 23, dok Play automatska zaštita zahteva 24. Dodat je regresioni test, potvrđeno da prvo pada, podignut `minSdkVersion` na 24 i `android/gradlew.bat bundleRelease` je prošao. Ponovo otpremljeni AAB je validiran kao 6 (1.3), Android 24+, target SDK 36.
- Android produkciono izdanje `WortWelt 1.3 – Visuelles Abenteuer` je 25. oktobra poslato Google-u na pregled; Play Console prikazuje `Промене на прегледу`. Izdanje još nije javno. Play upozorava da 1.096 ranije podržanih starijih uređaja neće podržavati ovu verziju zbog pomeranja minSdk na 24; dodatno postoji neblokirajuće upozorenje za deobfuscation fajl.
- Provera Android popravke: `npm test -- --reporter=dot` — 67/67 prošlo; `npm run typecheck` — prošlo; `git diff --check` — prošlo.
- Codemagic build `6ade1ba14a72334e32e508ae` je završen; publish log potvrđuje `Version: 1.2`, `Version code: 7`, `Min OS version: 15.0` i `UPLOAD SUCCEEDED with no errors` (delivery UUID `763de3e2-ef69-44e9-946b-e755c0277602`).
- U App Store Connect-u kreirana je verzija 1.2, dodat build 7, upisane nemačke napomene o izmenama i aktuelne review beleške. Apple je potvrdio `1 Item Submitted`; status verzije je `Waiting for Review`, prijava `acb7c695-8c48-4d8c-a8f6-eee936040e07`. Automatska objava posle odobrenja je uključena.
- Google Play pregled objavljivanja potvrđuje `Промене на прегледу` za produkciono izdanje `WortWelt 1.3 – Visuelles Abenteuer`. Ni iOS 1.2 ni Android 1.3 još nisu javno dostupni u trenutku ove provere; na konačnu odluku čekaju Apple i Google.

## 2026-10-25 — prepare iOS 1.1 (6) and Android 1.3 (6)

- Google Play Console showed production active at WortWelt 1.2, version code 5, in 3 countries/regions. The closed-testing track also had WortWelt 1.2. The new Android bundle therefore uses version code 6 and version name 1.3.
- Codemagic build `6aa6faf595f3e1856e8a0f67` successfully uploaded iOS 1.1 (5) to App Store Connect, with minimum iOS 15.0. The new iOS build number is 6; the workflow remains upload-only (`submit_to_app_store: false`).
- Google Play subscription `de.wortwelt.app.premium.monthly` has an active 7-day trial offer, but its monthly base plan is still Draft and must be activated before the subscription can be purchased. The console displayed 173 countries/regions for both plan and offer; the exclusions were not independently confirmed.
- App Store Connect currently redirects to a failed sign-in page, so the current review/submission status could not be verified in this session.
- Verification: `npm test -- --reporter=dot` — 11 files, 67 tests passed; `npm run typecheck` — passed; `npm run build` — passed; `git diff --check` — passed.
- Android packaging: `npm run cap:sync` completed; `android/gradlew.bat bundleRelease` — BUILD SUCCESSFUL; signed AAB produced at `android/app/build/outputs/bundle/release/app-release.aab` (13,068,842 bytes). Android Gradle Plugin emitted its existing compileSdk 36 compatibility warning.

## 2026-12-06 — pretplate i organski cilj

- Apple javni listing prikazuje IAP WortWelt Premium, 3,99 € mesečno u Nemačkoj i 7 dana probe; Google Play listing je javno dostupan i prikazuje 1+ preuzimanja. Javne stranice ne prikazuju aktivne korisnike ni broj aktivnih pretplata. Apple listing i dalje prikazuje jezik English, a Google Play opis sadrži zastarelu rečenicu o govornoj vežbi.
- Izvorni WortWelt tok obuhvata učitavanje ponude/cene, kupovinu, pending/otkazano/neuspešno stanja i restore. `npm test -- --reporter=dot --maxWorkers=1 --no-file-parallelism` — 13 fajlova, 82/82 testa prošlo; `npm run typecheck` — prošao.
- `adb devices -l` — nije mogao da pokrene ADB daemon; nema dostupnog emulatora za tok kupovine. Postojeći lokalni IPA/AAB su od 25. oktobra i nisu dokaz verzije trenutnog koda. Nijedna stvarna Google Play ili Apple sandbox transakcija nije potvrđena.
- Kod native gateway-a nema receipt validator, odmah završava `approved` transakciju i odmah proverava `store.owned()` posle osvežavanja. Dokumentacija biblioteke navodi da bez receipt validacije `owned()` može ostati false u zavisnosti od platforme. Ovo je rizik, ne potvrđen uzrok; pre ispravke treba reprodukovati na Play license tester-u i TestFlight sandbox-u.
- Cilj je aktivan: 10.000 korisnika i 500 aktivnih pretplata; to je aspiracioni cilj, ne trenutni rezultat. Sledeće merenje treba uzeti agregatno iz Play Console i App Store Connect-a, odvojeno po platformi i periodu, bez analitike dece u aplikaciji.

## 2026-12-06 — pouzdaniji povratak iz store kupovine

- Reprodukcija/test-first: novi test za kasno `receiptUpdated` obaveštenje prvo je pao jer helper za čekanje vlasništva nije postojao. Novi UI test je takođe pao na neuhvaćenom odbijanju kupovine, a dugmad su ostala na „Bitte warten…”.
- Native gateway sada nakon kupovine/restore čeka promenu store računa do 15 sekundi, pa vraća potvrđeno vlasništvo ili jasno pending/nepronađeno stanje; listener se uklanja po završetku. Premium UI hvata greške kupovine i restore-a i uvek oslobađa dugmad.
- `npm test -- --reporter=dot --maxWorkers=1 --no-file-parallelism src/services/subscriptions.test.ts src/subscriptionDisclosure.test.tsx` — 13/13 prošlo.
- `npm test -- --reporter=dot --maxWorkers=1 --no-file-parallelism` — 13 fajlova, 84/84 prošlo; `npm run typecheck` — prošao; `npm run build` — prošao; `git diff --check` — prošao.
- `npm run cap:sync` — prošao, ugrađeni native bundle sadrži provereni ID pretplate i plugin `cordova-plugin-purchase@13.18.0` je pronađen za Android/iOS. Windows nema CocoaPods ni `xcodebuild`, zato nije napravljen IPA; Android emulator nije dostupan (`adb devices -l` nije mogao pokrenuti ADB daemon), zato nema instalacionog/runtime testa.
- Promena ostaje lokalna; nije urađena Store transakcija niti upload/release. Receipt validation nije uveden — potrebna je procena backend-a/servisa i sandbox reprodukcija pre tvrdnje da je billing ispravan.

## 2026-12-06 — organski KPI i roditeljski sadržaj

- Organski cilj je operacionalizovan bez in-app praćenja dece: 10.000 first-time downloads je samo proxy dosega (ne jedinstveni ljudi); 30-dnevno aktivne uređaje pratiti posebno; 500 znači aktivne plaćene pretplate, a probne korisnike brojati odvojeno. Odnos 500/10.000 je 5% aritmetike cilja, ne prognoza konverzije.
- Pripremljena su četiri nemačka objavna nacrta za roditelje (alfabet, prve reči, pisanje slova, zajedničko čitanje), sa vezama ka odgovarajućim besplatnim vodičima. Nacrti nisu objavljeni; nema spoljnog posta.
- `npm test -- --reporter=dot --maxWorkers=1 --no-file-parallelism src/organicMetadata.test.ts` — 1 fajl, 9/9 testova prošlo. `git diff --check` — prolazi.
- `render.yaml` opisuje Static Site build `npm ci && npm run build` i `dist` publish folder, ali ne beleži dashboard branch/deploy status. Javni Render URL nije bio dostupan kroz web proveru; javna objava vodiča nije potvrđena i nije izvršen deploy.

## 2026-12-06 — dodatna provera store listinga i Android sandbox okruženja

- Ponovo otvoreni javni listingi: Apple App Store prikazuje WortWelt Premium kao In-App Purchase za 3,99 € u Nemačkoj i 7 dana probe; Google Play listing je dostupan i prikazuje 1+ preuzimanja, ali javna stranica ne potvrđuje da je Play billing transakcija uspešna.
- `sdkmanager.bat --list_installed` potvrđuje instaliranu sliku `system-images;android-35;google_apis_playstore;x86_64`.
- Napravljen je odvojen privremeni AVD `WortWelt_Subscription_QA` pod `%TEMP%\WortWelt-AndroidQA`; nijedan postojeći AVD profil nije menjan.
- Emulator prvo nije mogao da kreira flag lock u zajedničkom `%USERPROFILE%\.android` direktorijumu (`error: 5`). Posle preusmeravanja emulator podataka u privremeni direktorijum, ADB i dalje nije mogao da pokrene daemon (`could not read ok from ADB Server`). Proces je završio; nije instalirana aplikacija i nije izvršena Play sandbox kupovina.
- Zaključak ostaje nepromenjen: Apple in-app purchase i probni period postoje u javnom listing-u, a aplikacija sadrži native tok kupovine/restore, ali stvarna naplata, probni period i restore nisu potvrđeni ni na Apple sandbox-u ni na Google Play license tester-u. Listing ili prolazni unit test nisu dokaz uspešne transakcije.
- Cilj je već aktivan: 10.000 first-time preuzimanja kao proxy dosega i 500 aktivnih plaćenih pretplata; trenutni iznosi pretplatnika nisu javno dostupni. Ne objavljivati nijedan broj aktivnih pretplata bez agregatnog izveštaja iz prodavnice.

## 2026-12-06 — runtime provera pretplate, Android

- Android SDK ima Google Play system image API 35. Pokrenut je namenski AVD
  `WortWelt_Subscription_QA` na `emulator-5560`; postojeći AVD profili nisu
  menjani. AVD je podignut softverskim GPU režimom nakon problema sa Intel
  OpenGL drajverom.
- `npm run cap:sync` — prošao; `android/gradlew.bat assembleDebug --no-daemon
  --console=plain` iz `android/` — `BUILD SUCCESSFUL` (88 zadataka). Gradle
  prijavljuje upozorenje da AGP 8.7.2 nije testiran sa compileSdk 36 i postojeće
  upozorenje za deprecated API u PurchasePlugin.
- Debug APK WortWelt 1.3, `versionCode 6`, paket `de.wortwelt.app`, uspešno je
  instaliran samo na namenski QA AVD; pokretanje `de.wortwelt.app.MainActivity`
  je evidentirano u ActivityManager logu. Play Store paket je prisutan.
- Stvarna Play ponuda/cena i kupovina još nisu proverene: AVD nije prijavljen
  na Play license tester nalog. Na emulatoru je ostavljeno njegovo ADB putanja
  upozorenje; vlasniku je zatraženo da ga zatvori i prijavi se nalogom koji je
  dodat kao license tester. Nije pokrenuta kupovina niti je moguće naplatiti
  stvarni novac ovim testom.
- Ponovljena lokalna provera: `npm test -- --reporter=dot --maxWorkers=1
  --no-file-parallelism` — 13 fajlova, 84/84 prošlo; `npm run typecheck` —
  prošao; `git diff --check` — prošao.
- Apple listing potvrđuje dostupnost proizvoda/ponude, ne transakciju. IPA,
  TestFlight sandbox kupovina i restore nisu provereni: ovo Windows okruženje
  nema Xcode/CocoaPods, a nema potvrđene sandbox transakcije sa Apple uređaja.
  Zaključak za obe prodavnice zato ostaje „transakcija nije dokazana”, ne
  „pretplata radi”.
- Aktivni cilj je nepromenjen: 10.000 first-time preuzimanja kao proxy dosega i
  500 aktivnih plaćenih pretplata. To nije ostvarena metrika; trenutne brojke
  moraju se očitati agregatno iz Play Console i App Store Connect-a.

## 2026-12-06 — statički audit potvrđuje billing grešku

- Proveren je trenutni native gateway naspram aktuelne dokumentacije
  `cordova-plugin-purchase` v13. Aplikacija obrađuje `approved` tako što odmah
  poziva `transaction.finish()`, ali ne poziva `transaction.verify()`, ne
  registruje `.verified()` događaj i nigde ne podešava `store.validator`.
- Zvanična dokumentacija dodatka kaže da je `approved` samo odobrenje platforme
  pre validacije, da se entitlement dodeljuje tek na `verified`, i da
  `store.owned()` bez receipt validacije može ostati `false`:
  https://purchase.cordova.fovea.cc/discover/about-the-plugin
  https://github.com/j3k0/cordova-plugin-purchase/blob/master/api/classes/CdvPurchase.Store.md
- Ovo potvrđuje produkcioni rizik u samom toku: kupovina može da se završi bez
  potvrđenog entitlement-a, a restore ne može pouzdano da utvrdi aktivnu
  pretplatu. Ne potvrđuje da se novac naplaćuje niti da se svaka transakcija
  ponaša isto; to i dalje zahteva Play license tester i Apple sandbox proveru.
- Bez validator servisa nema bezbednog završetka popravke. Potrebna je odluka
  vlasnika o destinaciji za slanje potvrda/transaction tokena (sopstveni
  backend ili treća strana) i odgovarajuće store credentials; nijedan secret
  nije pregledan ili menjan u ovom auditu.

## 2026-12-06 — ispravka organskih SEO ulaza

- Google Search Central pravilo za SoftwareApplication traži `offers.price=0`
  kada je samo preuzimanje aplikacije besplatno; mesečna pretplata ne sme biti
  predstavljena kao cena same aplikacije:
  https://developers.google.com/search/docs/appearance/structured-data/software-app
- Test-first: testovi za cenu preuzimanja i Apple CTA prvo su pali (2 neuspešna,
  7 uspešnih). `index.html` sada označava aplikaciju kao besplatnu, a
  `/deutsch-lernen/` nudi zasebne direktne Google Play i App Store linkove.
- `npm test -- --reporter=dot --maxWorkers=1 --no-file-parallelism
  src/organicMetadata.test.ts` — 9/9 prošlo; `npm run typecheck` — prošao;
  `npm run build` — prošao; proveren je stvarni `dist/` izlaz; `git diff
  --check` — prošao.
- Završna regresiona provera celog projekta:
  `npm test -- --reporter=dot --maxWorkers=1 --no-file-parallelism` —
  13 fajlova, 84/84 prošlo.
- Metricool brand proverom nije pronađena nijedna povezana društvena mreža;
  zato nema kanala za analitiku ili zakazivanje. Nije objavljena nijedna objava.
- SEO izmene su lokalne; Render deploy i Google indeksacija nisu potvrđeni.

## 2026-12-06 — javni listing i funnel status

- Provereni su zvanični javni store listingi i linkovi sa samih listinga.
  Google Play za `de.wortwelt.app` prikazuje `1+` downloads, ažuriran je
  25. oktobra 2026. i prikazuje napomenu za verziju 1.2. To nije broj aktivnih
  korisnika niti dokaz o pretplatama.
- Google Play opis još tvrdi da aplikacija ima lokalnu govornu vežbu uz
  roditeljsko odobrenje. Trenutne privacy/support stranice izričito navode da
  mikrofon nije korišćen; aplikacija više nema mikrofon. Listing treba ispraviti
  u Play Console-u, ali javni store metadata nije menjan.
- Apple javni listing prikazuje 1.2, zahtev iOS/iPadOS 15+, Premium 3,99 € u
  Nemačkoj i 7 dana probe; istovremeno listing prikazuje jezik English umesto
  nemačkog. Nijedan od ovih javnih listinga ne prikazuje aktivne pretplatnike.
- Žive Render privacy/support rute dostupne su preko Play listinga; direktni
  SEO `/deutsch-lernen/` i Search Console indeksacija nisu potvrđeni.
- `mcp__codex_apps__metricool_getbrandsettings` — brand nema povezane društvene
  mreže; zakazivanje/objava i analitika zato nisu mogući. GitHub commit check i
  push workflow lista za `6b4ccd0` prazni su, što nije dokaz Render deploy-a.
- Android SDK navodi tri emulatora, uključujući namenski `emulator-5560`, ali
  `adb shell` komande na njemu su ostale bez odgovora i prekinute bez izmene
  emulatora. Nije pokrenut purchase flow. Za obe prodavnice i dalje važi:
  transakcija/restore nisu runtime potvrđeni.
- Sledeće konkretne stavke za vlasnika: povezati zvanični WortWelt roditeljski
  kanal u Metricool, prijaviti namenski emulator Play license tester nalogom,
  potvrditi sigurno odredište za transakcione tokene/receipt validaciju i
  odobriti tačan tekst pre javne izmene Play/Apple listinga.
- Javni izvori: https://play.google.com/store/apps/details?id=de.wortwelt.app ;
  https://apps.apple.com/de/app/wortwelt/id6799439071 ;
  https://wortwelt.onrender.com/support ; https://wortwelt.onrender.com/privacy/ .
- Posle ovog dokumentacionog ažuriranja, `npm test -- --reporter=dot
  --maxWorkers=1 --no-file-parallelism` — 13 fajlova, 84/84 prošlo.

## 2026-12-06 — priprema nemačkog store listinga

- Pripremljen je privatan, neobjavljen nacrt za nemački Google Play opis i
  nemačku App Store lokalizaciju u `docs/codex/STORE_LISTING_DRAFT.md`.
  Uklanja netačnu mikrofon/govornu vežbu tvrdnju, ne obećava rezultate učenja i
  ne ugrađuje fiksnu cenu u Google opis; tekst još treba vlasnički pregled i
  proveru aktivne Play ponude pre slanja.
- Izmereni limiti: Play kratki opis 73 znaka (limit 80); Apple subtitle 25
  (limit 30), Werbetext 151 (limit 170), keywords 80 UTF-8 bajtova (limit
  100). Google puni opis je znatno ispod limita 4.000 znakova.
- Zvanični billing izvori potvrđuju serversku validaciju kao preporučeni tok:
  Google Play kupovni token preko bezbednog backend-a i App Store signed
  transaction/receipt provera na serveru. `cordova-plugin-purchase` v13
  predviđa `transaction.verify()`, `.verified()` i zatim `finish()`; pre
  podešavanja servera i prenosa transakcionih podataka potrebni su dogovoreni
  endpoint i odgovarajući store access.
- Zabrane/ograničenja i reference:
  https://developer.android.com/google/play/billing/security ;
  https://developer.apple.com/documentation/appstoreserverapi ;
  https://purchase.cordova.fovea.cc/discover/receipt-validation-importance ;
  https://support.google.com/googleplay/android-developer/answer/9859152 ;
  https://developer.apple.com/app-store/product-page/ .

## 2026-12-06 — objava i provera organskih ulaznih stranica

- Render Static Site `wortwelt` (ID `srv-d9rh4pdbedkc73bo8t30`) prebačen je sa
  stare deployment grane na testiranu granu
  `codex/autonomous-stabilization/wortwelt-subscription-links-20260913`;
  deploy je uspešno završio kao `Live` sa commit-om `a4d9e78`.
- Javno su direktno proverene roditeljska stranica i sve četiri SEO rute:
  `/deutsch-lernen/`, `/deutsches-alphabet/`, `/erste-deutsche-woerter/`,
  `/buchstaben-schreiben/` i `/deutsche-geschichten/`. Svaka prikazuje
  odgovarajući statički H1 i sadržaj; početna `/` ostaje aplikacija.
- Android i Apple stvarne pretplate još nisu potvrđene: audit koda i dalje
  pokazuje `approved -> transaction.finish()` bez `verify()`/`verified()`.
  Nije poslata transakcija na server niti pokrenuta kupovina. Za bezbednu
  popravku nedostaje dogovorena receipt/token validator destinacija i pristup;
  tražena je odluka vlasnika.
- Render build je uspešan, ali `npm ci` je prijavio 19 ranjivosti zavisnosti
  (1 low, 7 moderate, 8 high, 3 critical). Nisu automatski menjane zavisnosti;
  potreban je poseban audit i regresioni testovi pre bezbednosnih nadogradnji.
- Organski dosezi i pretplate nisu očitani iz vlasničkih kontrolnih tabli;
  javni indikator Play `1+` ostaje jedini grubi broj i ne meri aktivne korisnike.
  Cilj 10.000 korisnika/first-time preuzimanja kao proxy i 500 aktivnih plaćenih
  pretplata ostaje aktivan, neostvaren i bez poznate početne metrike.
- Raniji testovi u ovom toku: `npm test -- --reporter=dot --maxWorkers=1
  --no-file-parallelism` — 13 fajlova, 84/84; `npm run typecheck` — prošao;
  `npm run build` — prošao. Render javni build je uspeo.
- Posle ovog zapisa: `npm test -- --reporter=dot --maxWorkers=1
  --no-file-parallelism src/services/subscriptions.test.ts` — 1 fajl, 7/7;
  `npm run typecheck` — prošao; `git diff --check` — prošao.

## 2026-12-06 — usklađivanje privacy funnel-a

- Dodan je test-first regression za fizičku WortWelt privacy stranicu: mora da
  vodi na WortWelt podršku, da tačno kaže da nema mikrofona i da ne pominje
  Slovolov. Prvo pokretanje je palo na nedostajućem `/support/` linku.
- Ispravljena je živa statička privacy stranica. Kontakt sada vodi na WortWelt
  support, a tvrdnje o mikrofonu i privatnosti odgovaraju aktuelnom kodu
  aplikacije. Ignorisani `public/` folder nije deo builda i nije menjan.
- `npm test -- --reporter=dot --maxWorkers=1 --no-file-parallelism
  src/pwa.wortwelt.test.ts` — 10/10; puna baterija istom komandom bez putanje —
  13 fajlova, 84/84; `npm run typecheck` — prošao; `npm run build` — prošao.
- Prvi deploy (`9918fd1`) potvrdio je statički policy fajl, ali ekran
  `/privacy/` u aplikaciji je i dalje pokazivao stari kontakt tekst. Test-first
  provera stvarnog React ekrana je to reprodukovala, pa je popravljen i
  `PublicInfoPage` uz regresioni test.
- Puna baterija posle React izmene: 13 fajlova, 84/84; ciljane PWA/app provere
  38/38; `npm run typecheck`, `npm run build` i `git diff --check` prošli.
- Commit `22bff34` je objavljen na WortWelt grani; Render deploy je javio
  `Your site is live`. Svež javni DOM za `/privacy/?fresh=22bff34` sada sadrži
  vidljiv link `WortWelt-Supportseite` na `/support`; raniji tab je bio na
  keširanoj staroj verziji.
- Pretplata i organski rast ostaju zasebno neostvareni ciljevi.
- Google Play i App Store listingi direktno dostupni su preko javnih URL-ova;
  četiri SEO vodiča iz nacrta za roditeljske objave nisu dostupni ovom web
  proverivaču, pa njihova javna dostupnost nije potvrđena (to samo po sebi nije
  dokaz da su nedostupni).
- `npm test -- --reporter=dot --maxWorkers=1 --no-file-parallelism` — 13
  fajlova, 84/84 prošlo; `git diff --check` — prošao.

## 2026-12-06 — revizija naplate i početnih metrika

- Ponovljen audit `src/services/subscriptions.ts`: native tok registruje
  `approved(transaction => transaction.finish())`; nema `transaction.verify()`,
  `.verified()` listener-a niti `store.validator` endpoint-a. Zato ne možemo
  da potvrdimo bezbedno proverenu kupovinu ili aktivnu pretplatu. Ovo samo po
  sebi ne dokazuje da store nikada ne obradi plaćanje, ali aplikacija trenutno
  nema dokazanu validaciju/entitlement proceduru za Android ni Apple.
- Zvanična dokumentacija `cordova-plugin-purchase` v13 propisuje
  `approved -> transaction.verify() -> verified -> receipt.finish()` i
  validator servis. Google preporučuje backend validaciju purchase token-a;
  Apple nudi App Store Server API / potpisane podatke transakcije. Ne šaljemo
  receipt/token trećoj strani dok vlasnik ne potvrdi endpoint i obradu tih
  podataka.
- Google Play Console sesija ovog pregleda prikazuje samo lični developerski
  profil ID `7856085751621195506`, koji nije istorijski WortWelt profil
  `6025228147019082292`; taj profil u konzoli označen je kao uklonjen zbog
  verifikacije naloga. Pošto su ID-jevi različiti, ovo nije dokaz da je
  WortWelt nalog uklonjen. Pokušaj otvaranja starog WortWelt dashboard URL-a
  preusmeren je na izbor profila; stvarni WortWelt brojevi nisu dostupni.
- Javni Play listing prikazuje samo grubu oznaku `1+` preuzimanja; to nije broj
  aktivnih ili jedinstvenih korisnika i ne prikazuje pretplatnike. Apple/Google
  aktivne uređaje, first-time downloads i aktivne plaćene pretplate za ciljnu
  aplikaciju ostavljamo kao `nepoznato` dok se ne otvore ispravne vlasničke
  konzole.
- Pregledana je organska landing stranica `/deutsch-lernen/`: ima direktne
  Google Play i App Store CTA linkove, jasno navodi funkcije bez mikrofona/
  oglasa i povezana je sa roditeljskim sadržajem. Sitemap sadrži pet javnih
  ulaznih ruta. To dokazuje implementaciju ulaznog sadržaja, ne indeksaciju,
  doseg niti instalacije.
- Nema povezanih društvenih kanala u ranijem Metricool pregledu, pa nacrti
  sadržaja nisu objavljeni i nema organske analitike. Ne tvrdimo da je cilj
  10.000 korisnika/500 pretplata ostvaren; nema početne metrike.
- Izvori za tok validacije pregledani 2026-12-06:
  https://purchase.cordova.fovea.cc/introduction ;
  https://developer.android.com/google/play/billing/security ;
  https://developer.apple.com/documentation/appstoreserverapi .

## 2026-12-06 — organski vodiči vode na obe prodavnice

- Regresioni test za četiri besplatna roditeljska vodiča prvo je pao: svi su
  vodili u Google Play, nijedan nije imao App Store CTA. Dodati su jasni Apple
  App Store linkovi uz postojeće Play linkove u vodičima za alfabet, prve reči,
  pisanje i priče. Nema novih trackera niti promena u aplikaciji.
- `npm test -- --reporter=dot --maxWorkers=1 --no-file-parallelism
  src/organicMetadata.test.ts` — 10/10; puna baterija — 13 fajlova, 85/85;
  `npm run typecheck` — prošao; `npm run build` — prošao (PWA precache 19
  fajlova, 595.34 KiB); `git diff --check` — prošao.
- Efekat je sada simetričan za iOS i Android nameru posle čitanja besplatnog
  sadržaja. To je poboljšanje funnel-a, ne dokaz instalacija, indeksacije ili
  rasta korisnika; platformne metrike ostaju nepoznate dok se ne otvore prave
  vlasničke konzole.
- Pokušaj Git push-a grane dva puta nije uspeo jer lokalni sistem ne razrešava
  `github.com` (`Could not resolve host`). Commit `ade0884` i prethodna dva
  lokalna dokumentaciona commita ostaju sačuvani; Render nije dobio novu verziju
  i zato se ne tvrdi da su App Store linkovi javno deployovani.
- Po obaveznom Android QA postupku pokrenut je `adb devices -l`, ali ADB daemon
  nije mogao da se startuje/poveže (`could not read ok from ADB Server`). Nije
  bilo emulatora za runtime UI/billing test i nijedno stanje emulatora nije
  promenjeno.

## 2026-12-06 — javni store listing i iOS jezik

- Direktna javna provera Google Play stranice `de.wortwelt.app` potvrđuje `1+`
  preuzimanja i još uvek prikazuje tekst o lokalnoj govornoj vežbi uz roditeljsko
  odobrenje, iako aplikacija ne koristi mikrofon. To je konkretna listing
  netačnost i verovatni UX/privacy signal za roditelje; nije moguće promeniti
  dok dostupni Play profil ne bude pravi WortWelt developerski profil.
- Javni App Store listing za Nemačku prikazuje v1.2, 3,99 € mesečno, 7 dana
  probe i nemački opis, ali Languages polje kaže samo Englisch; nema dovoljno
  ocena da prikaže pregled. Apple dokumentacija razlikuje ovaj binary Languages
  spisak od App Store metadata lokalizacije i navodi bundle lokalizacije kao
  izvor. Projekat već ima `CFBundleDevelopmentRegion=de`, ali nije imao
  `CFBundleLocalizations`.
- Dodan test-first uslov iOS bundle-a da eksplicitno deklarše `de`, pa dodat
  `<key>CFBundleLocalizations</key><array><string>de</string></array>` u
  `ios/App/App/Info.plist`. Test dokazuje izvorni plist, ne konačni App Store
  prikaz; za potvrdu je potreban novi Codemagic/Xcode binary i Apple processing.
- `npm test -- --reporter=dot --maxWorkers=1 --no-file-parallelism
  src/storeMetadata.test.ts` — 5/5; puna baterija — 13 fajlova, 86/86;
  `npm run typecheck` — prošao; `npm run build` — prošao; Python `plistlib`
  parsirao plist i proverio `CFBundleLocalizations=['de']`; `git diff --check`
  — prošao.
- Apple izvori pregledani 2026-12-06:
  https://developer.apple.com/help/app-store-connect/manage-app-information/localize-app-information/ ;
  https://developer.apple.com/documentation/bundleresources/information-property-list/cfbundlelocalizations .
- Javni listingi: https://play.google.com/store/apps/details?id=de.wortwelt.app ;
  https://apps.apple.com/de/app/wortwelt/id6799439071 .

## 2026-12-06 — početni snapshot dosega i pretplata

- Kreiran `docs/codex/GROWTH_SNAPSHOT_2026-12-06.md` kao početni agregatni
  snapshot sa odvojenim Apple/Google kolonama, javnim grubljim signalima i
  eksplicitnim `Nepoznato` za nedostupne first-time downloads, aktivne uređaje,
  paid subscribers, trials, store conversion, Search Console i social reach.
- Jedina javna brojka za Android je `1+`, koja nije korišćena za izmišljanje
  korisničkog broja ili stope rasta. Apple javno nema dovoljno ocena za pregled.
- Sledeće očitavanje predviđeno je za 2027-01-06 uz ispravne vlasničke profile.

## 2026-12-06 — očitavanje WortWelt Play Console-a

- Pronađen je prijavljen WortWelt developer profil i otvorena je tačna aplikacija
  `de.wortwelt.app`. Produkcioni rollout je prikazan kao 100%, objavljen
  28. oktobra 2026, bez neobjavljenih promena.
- Izveštaj „publika koja je instalirala“, poslednjih 28 dana, segment Nemačka,
  prikazuje 27 dnevnih redova. U vidljivom delu 4. decembar ima 2, a 3. decembar
  1. Ne tretirati to kao first-time downloads, jedinstvene osobe ili ukupan
  broj korisnika; KPI je drugačiji, a svih 27 redova nije sabrano.
- U Play Console-u je mesečni auto-renewing osnovni paket `premium-monthly`
  aktivan u 173 zemlje/regije; ponuda `trial-7d` takođe je prikazana aktivnom
  u 173 zemlje/regije. Ovo dokazuje konfiguraciju, ali ne i stvarnu kupovinu,
  ispravnost naplate, isporuku entitlement-a ili broj aktivnih proba/pretplata.
  Nije izvršena test-kupovina niti korišćen korisnički token/račun.
- Apple App Store Connect je tražio prijavu, pa Apple proizvod, prihvaćene
  transakcije i broj aktivnih pretplata nisu potvrđeni. Nije izmenjeno nijedno
  App Store/Play billing podešavanje.
- `npm test -- --reporter=dot --maxWorkers=1 --no-file-parallelism` — 13 fajlova,
  86/86; `npm run typecheck` — prolazi; `npm run build` — prolazi (Vite/PWA).
- Ažuriran je `docs/codex/GROWTH_SNAPSHOT_2026-12-06.md` sa razdvajanjem
  konfigurisanog Play proizvoda od dokazive naplate i pretplatničkih brojki.
- Otvorene prepreke za organski rast ostaju: Metricool brend nema povezanu
  društvenu mrežu, Search Console nije potvrđen, a Play listing i dalje ima
  netačnu mikrofon/govornu tvrdnju. Nije slata objava niti menjana store lista.

## 2026-12-06 — GitHub organska izdanja sinhronizovana

- Ponovljen je običan `git push origin HEAD` bez force opcije; uspešno je poslao
  codex granu sa dokumentacionim i organskim SEO izmenama. GitHub je potvrdio
  pomeranje grane sa `22bff34` na `46da509`; `main` nije menjan.
- Javni Render URL trenutno nije moguće očitati iz ovog okruženja:
  `Invoke-WebRequest` prijavljuje `No such host is known`, a web preglednik
  takođe ne može da dohvati `wortwelt.onrender.com`. Zbog toga se push ne smatra
  Render deploy-om i javni SEO sadržaj nije potvrđen kao objavljen.
- U ovom pokušaju `adb devices -l` je nakratko prikazao tri emulatora, ali
  naredna ADB komanda nije mogla da se poveže (`could not read ok from ADB
  Server`). Nije pokrenut billing dijalog niti probna/realna kupovina.

## 2026-12-06 — potvrđen Render organski funnel

- Render dashboard prikazuje servis `wortwelt` povezan sa repozitorijumom
  `angro-scraper/wortwelt` i granom
  `codex/autonomous-stabilization/wortwelt-subscription-links-20260913`.
  Deploy `8d11a9b` ima status `Live`; automatski deploy se završio za 21,5 s.
- Javni `https://wortwelt.onrender.com/` se otvara, a
  `https://wortwelt.onrender.com/deutsch-lernen/` prikazuje roditeljski vodič,
  direktan CTA za Google Play i CTA za App Store. Stranica navodi da Premium
  cenu/ probu određuje sam store; nema netačnog obećanja govorne funkcije.
- Ovo je dokaz da je organski landing objavljen, ne dokaz indeksacije, organskog
  saobraćaja, instalacija ili pretplata. Search Console i prodajni KPI ostaju
  potrebni za merenje uticaja.

## 2026-12-06 — Android emulator billing QA prepreka

- `adb devices -l` kratkotrajno navodi stare emulatore, ali nema funkcionalnog
  ADB endpoint-a. Server na podrazumevanom `127.0.0.1:5037` ne može da se
  pokrene zbog zauzetog/rezervisanog porta; server na alternativnom portu 5038
  se pokrene, ali nema povezanih uređaja.
- SDK sadrži Play Store AVD `Pixel_7` (`google_apis_playstore`, Android 35), ali
  njegovo pokretanje ne prolazi: emulator prijavljuje `error: 5` pri kreiranju
  `C:\Users\49162\.android\emu-last-feature-flags.protobuf.lock`. Proces je
  zaustavljen, bez menjanja ACL-a ili postojećih podataka AVD-a.
- Nije moguće potvrditi Play billing ekran, cenu koju vraća Play Billing,
  probni period u uređaju ni otključavanje Premium-a. Nije izvršena kupovina.
- Sledeći bezbedan korak: vlasnik ili administrator treba da obezbedi
  funkcionalan Play Store emulator/uređaj sa test nalogom ili izolovan AVD
  direktorijum koji može da upisuje; zatim ponoviti test kupovine bez finalne
  potvrde i odvojeno restore/entitlement testove.
- `npm test -- --reporter=dot --maxWorkers=1 --no-file-parallelism` — 13 fajlova,
  86/86 prolazi; regresije u lokalnom kodu nisu nađene.
- Napravljen je izolovan Play Store AVD u posebnom QA direktorijumu i bez
  kopiranja korisničkih podataka. Njegov start log i
  `emulator -accel-check` potvrđuju da x86_64 emulator ne može da startuje jer
  hardverska virtualizacija nije dostupna: Hyper-V / Windows Hypervisor
  Platform treba da budu omogućeni. Nije promenjena nijedna Windows funkcija.

## 2026-12-06 — besplatne štampive kartice za organski funnel

- Dodata je nemačka javna stranica `/buchstaben-karten/` sa svih 30 kartica
  (A–Z, Ä, Ö, Ü, ß), primerima reči, kratkom roditeljskom aktivnošću i
  štampom preko browser dijaloga. Sadržaj je dostupan bez naloga i bez
  prikupljanja podataka; stranica vodi ka postojećim vodičima i store listingima.
- Stranica je dodata u sitemap i povezana iz vodiča za nemačku abecedu.
- Test-first: novi SEO test je prvo pao jer stranica nije postojala; posle
  implementacije `npm test -- --reporter=dot --maxWorkers=1 --no-file-parallelism`
  prolazi sa 13 fajlova i 87/87 testova. `npm run typecheck` prolazi.
- `npm run build` prolazi (Vite 7.3.6 i PWA generisanje; 20 precache stavki);
  prvo pokretanje je izgradilo bundle ali nije završilo PowerShell sesiju,
  ponovljeno sa `CI=true` završilo je sa exit code 0.
- `git diff --check` prolazi; build artefakt `dist/buchstaben-karten/index.html`
  je prisutan. Nije urađeno indeksiranje u Search Console-u, jer vlasnički
  property/pristup nije potvrđen.
- Ovo je organski sadržajni resurs, ne dokaz da ga je Google indeksirao niti da
  donosi klikove, instalacije ili pretplate. Te metrike i dalje zahtevaju
  Search Console / store analitiku i naredna poređenja.
- Commit `876d11a` je pushovan na postojeću dozvoljenu GitHub granu. Web alat
  nije mogao da otvori novi javni URL, a Edge je bio na drugoj stranici; zato
  Render deployment i live sadržaj nisu potvrđeni u ovoj proveri.
- Pronađena je moguća urednička evaluacija Stiftung Lesen / lesenmit.app.
  Zvanična handreichung kaže da mogu da se predlože nemačkojezičke aplikacije
  za procenu jezičkih/čitalačkih veština. Napisana je datirana poruka-nacrt u
  `docs/codex/ORGANIC_OUTREACH_2026-12-06.md`; poruka nije poslata, troškovi i
  aktuelni postupak nisu potvrđeni, a vlasnik mora sam da odobri svaki kontakt.
- Rezultati javne pretrage za kartice, 6. decembar 2026: roditelji traže
  materijale za abecedu/predškolce; besplatne štampive kartice su zato
  relevantan sadržajni ulaz, ali nema Search Console podataka koji bi dokazali
  stvarnu potražnju ili konverziju WortWelt-a.
- Javni Apple App Store listing je read-only proveren: prikazuje aktuelnu
  verziju 1.2 (25. oktobar), IAP „WortWelt Premium“ 3,99 €, opis sa 7-dnevnom
  probom i jezik listinga „EN Englisch“. To dokazuje samo javni store prikaz;
  ASC billing/statistika nisu očitani, a kupovina nije testirana. Jezik je
  mogući ASO problem; potrebno je da vlasnik proveri nemačku localization u ASC.
- Ponovljena Android QA provera: u popisu prozora je postojao emulator prozor,
  ali nije bilo `qemu-system-x86_64` procesa. `adb -P 5038 devices -l` uspešno
  prijavio praznu listu uređaja; podrazumevani ADB endpoint je ostao nereagujeći.
  Dakle nije bilo stvarnog emulatora za test Billing-a.
- GitHub push potvrđen do commit-a `e01792f`; međutim Render URL nije dostupan
  zbog DNS greške, pa poslednji deploy sadržaja kartica ostaje neproveren.

## 2026-12-06 — dodatni ASO i billing rizici

- Javno pretraživanje za tačan package ID `de.wortwelt.app` nije vratilo
  rezultate u web pretraživaču. Upiti za „WortWelt Deutsch“ prikazuju drugu
  Android aplikaciju drugog developera sa sličnim imenom, kao i generički
  „Word World“. Ovo je signal pretraživačke vidljivosti/brand konfuzije, ne
  dokaz da Play listing nije dostupan direktnim URL-om.
- Zvanična Apple dokumentacija ističe da ime proizvoda utiče na otkrivanje u
  pretrazi i savetuje prepoznatljivo ime koje nagoveštava funkciju; i Apple i
  Google ograničavaju ime na 30 znakova. U `STORE_LISTING_DRAFT.md` dodat je
  kandidat `WortWelt: Deutsch für Kinder` (28 znakova), uz podnaslov od 24
  znaka. Nije unet u store i ne predstavlja vlasničku odluku.
- Pregled zvanične `cordova-plugin-purchase` v13 dokumentacije potvrđuje da je
  tok `approved → transaction.verify() → verified → receipt.finish()` preporučen
  uz validaciju; bez validacije `store.owned()` može biti zasnovan na lokalnim
  podacima i može ostati false u zavisnosti od platforme. WortWelt trenutno
  poziva `transaction.finish()` odmah u `approved`, ne postavlja `store.validator`
  i Premium entitlement zasniva na `store.owned()`. To je konkretan rizik u
  implementaciji, ali stvarni uzrok korisnikovog problema ostaje nepotvrđen
  dok se kupovina/restore ne reprodukuju. Backend validator ili servis zahteva
  vlasničku odluku o trećoj strani, privatnosti i tajnim kredencijalima;
  ništa od toga nije podešavano.
- Izvori: https://developer.apple.com/app-store/product-page/ ;
  https://support.google.com/googleplay/android-developer/answer/9859152 ;
  https://purchase.cordova.fovea.cc/discover/receipt-validation-importance ;
  https://purchase.cordova.fovea.cc/setup/setup-capacitor .
- Metricool `getBrandSettings` read-only provera vraća da izabrani brend nema
  povezanu društvenu mrežu; nema dozvoljenog kanala za objavu ni podataka o
  dosegu. Dodat je nemački nacrt objave za kartice u
  `docs/codex/ORGANIC_CONTENT_CALENDAR.md`, sa uslovom da se objavi tek kada
  Render live deployment bude potvrđen. Nacrt nije zakazan niti poslat.

## 2026-12-06 — metapodaci za deljenje kartica

- Organski resurs `/buchstaben-karten/` dobio je Open Graph naslov/opis/URL,
  `twitter:card` i Schema.org `LearningResource` metapodatke (nema sliku za
  deljenje, jer odgovarajući vizuelni asset još nije pripremljen).
- Test-first: SEO test za nove metapodatke prvo je pao na nedostajućem
  `og:title`; nakon izmene ceo test paket prolazi: 13 fajlova, 87/87 testova.
  `npm run typecheck`, `CI=true npm run build` (PWA: 20 precache stavki) i
  `git diff --check` prolaze.
- Javno proveravanje `https://wortwelt.onrender.com/buchstaben-karten/` i
  `/sitemap.xml` još uvek ne uspeva zbog „No such host is known“; nema dokaza
  da su izmene na Render-u live ili indeksirane. Nije poslata objava.
- Nije moguće potvrditi Apple/Google naplatu bez stvarne sandbox kupovine i
  restore-a na uređaju. Google Play nudi aktivnu konfiguraciju po prethodnoj
  proveri, ali ona nije dokaz transakcije. Apple/App Store Connect statistika
  i dalje nije očitana. Korisnički cilj (10.000 korisnika, 500 plaćenih
  pretplata) ostaje aktivan; nema autoritativnog početnog broja.
- Pripremljena je i deljiva Open Graph slika koristeći postojeću WortWelt
  ilustraciju lisice. SEO test proverava punu sliku i large-image preview za
  X/Twitter; testovi/typecheck/build su ponovo uspešni nakon izmene.
- Ponovo direktno očitani javni listingi: Google Play prikazuje `1+` (nije
  tačan broj ljudi), a App Store prikazuje verziju 1.2, iOS 15+, „EN Englisch“,
  7 dana probe + 3,99 €/mesec i nedovoljno ocena za pregled. Zabeleženo u
  `docs/codex/GROWTH_SNAPSHOT_2026-12-06.md`; ovo ne zamenjuje ASC/Play
  analitiku ni probnu transakciju.
- Javni engleski Google Play opis još obećava vežbu govora koju aplikacija više
  nema (izvorni test proverava odsustvo `VoicePractice` i dozvole za mikrofon).
  Dodat je tačan zamenski tekst u `docs/codex/STORE_LISTING_DRAFT.md`. Listing
  u konzoli nije menjan.

## 2026-12-06 — ispravan redosled Android/iOS kupovine

- Test-first regresioni test je prvo pao jer lifecycle handler nije postojao.
  Izvorni kod je ranije pozivao `transaction.finish()` odmah na `approved`,
  bez `transaction.verify()`. Dokumentacija dependency-ja
  `cordova-plugin-purchase@13.18.0` pokazuje redosled
  `approved → transaction.verify() → verified → receipt.finish()`.
- Dodata je funkcija `registerPurchaseLifecycle`, a nativni gateway sada
  proverava odobrenu transakciju i završava račun tek u `verified` callback-u.
  Novi test proverava da `finish()` nije pozvan pre `verified` događaja.
- Provera posle izmene: 13 test fajlova, 88/88 prolazi; `npm run typecheck`,
  `CI=true npm run build` (PWA 20 precache stavki) i `git diff --check` prolaze.
- Ovo je dokaz ispravnog klijentskog redosleda, ne dokaz stvarne Apple/Google
  kupovine. Validator nije konfigurisan; sam plugin upozorava da `store.owned()`
  bez validacije može ostati netačan na nekim platformama. Potrebni su testovi
  kupovine/restore-a na uređaju, a za sigurnu serversku potvrdu ostaje potrebna
  vlasnička odluka o validator endpoint-u, privatnosti i server tajnama.
- Native dijagnostika: `npm run cap:sync` završava i za Android i za iOS, nađe
  `cordova-plugin-purchase@13.18.0` i kopira storefront-enabled bundle; iOS
  korak preskače CocoaPods/xcodebuild jer nisu dostupni na ovom Windows hostu.
  `:app:compileDebugJavaWithJavac` prolazi. `:app:assembleDebug` nije mogao da
  prepiše postojeći `android/app/build/outputs/apk/debug/app-debug.apk` („not
  writeable“); artefakt nije uklanjan ni zamenjen, pa novi APK nije potvrđen.
- Test-first zaštita Android build konfiguracije: signing fajl se sada otvara
  samo kada je eksplicitno tražen release task; debug konfiguracija/kompajliranje
  ne učitava upload-key tajne. Novi regresioni test je prvo pao, pa prolazi.
  Kompletno: 13 test fajlova, 89/89; `npm run typecheck`, `CI=true npm run
  build` (PWA 20 precache stavki) i `git diff --check` prolaze.

## 2026-12-06 — javni support kao ulaz u organske vodiče

- Javni Google Play listing vodi na Render `/support` i `/privacy`; direktno
  otvaranje preko linkova listinga potvrdilo je da obe stranice služe sadržaj.
  Direct URL otvaranje novih vodiča kroz web indeks alat nije uspelo, pa njihov
  live status ostaje odvojen od potvrđene dostupnosti domena.
- Stranica podrške sada ima canonical i Open Graph podatke, linkove ka pet
  besplatnih roditeljskih vodiča i jasne Play/App Store ulaze. Time vodiči imaju
  internu vezu sa već indeksiranom javnom support stranicom.
- Test-first: test je prvo pao na nedostajućem canonical-u i linkovima; zatim
  ceo paket prolazi sa 13 fajlova, 89/89. Typecheck, `CI=true npm run build`
  (PWA 20 precache stavki) i `git diff --check` prolaze.
- Izvori javne dostupnosti provereni 2026-12-06: Google Play listing
  `https://play.google.com/store/apps/details?id=de.wortwelt.app`, njegove
  support i privacy link-putanje. Nema podataka o vodičima u Search Console-u,
  indeksiranju, klikovima ili store konverziji; cilj rasta ostaje neizmeren.
- Posle push-a `9258ceb`, javni crawler i dalje vraća staru `/support` verziju
  bez roditeljskih linkova. To može biti crawler keš, ali nije dokaz novog
  Render deploy-a; nove linkove ne proglašavati live dok se ne vidi sveža
  verzija kroz Render deploy zapis ili javni HTML bez keša.

## 2026-12-06 — preview deljenja za roditeljske vodiče

- Dodati su Open Graph naslov, opis, kanonski URL, ilustracija lisice i Twitter
  large-image preview za četiri vodiča koji su ih ranije izostavljali i za
  roditeljsku landing stranicu; vodič sa karticama je već imao ove oznake.
- Test-first regresioni test `svi roditeljski vodiči imaju potpun preview za
  deljenje` prvo je pao na nedostajućem `og:title`, a zatim prolazi.
- Dokazi: `npm test -- --reporter=dot --maxWorkers=1 --no-file-parallelism
  src/organicMetadata.test.ts` (12/12); `npm run typecheck`; `$env:CI = 'true';
  npm run build` (PWA 20 precache stavki); kompletan `npm test -- --reporter=dot
  --maxWorkers=1 --no-file-parallelism` (13 fajlova, 90/90); `git diff --check`.
- Ovo je spremno za objavu kao sledeći organski SEO/share-preview korak, ali
  još nije javno potvrđeno na Render-u. Korisnički cilj (10.000 korisnika i
  500 aktivnih pretplata) i stvarne konverzije ostaju bez dostupne analitike.
- Render Settings prikazuje servis `wortwelt` na dozvoljenoj WortWelt grani.
  Auto-deploy commit-a `8a3176566e3d14bedb53325145eda79ce42b1c08` je završen sa
  `Deploy succeeded | Live`. Javni browser je potvrdio sadržaj na svih šest
  roditeljskih ruta: `/deutsch-lernen/`, `/deutsches-alphabet/`,
  `/erste-deutsche-woerter/`, `/buchstaben-schreiben/`, `/deutsche-geschichten/`
  i `/buchstaben-karten/`; prethodni povratak na `/` bio je tokom prelaza
  deploy-a.
- Korekcija billing analize nakon direktne inspekcije `cordova-plugin-purchase`
  13.18.0: `transaction.verify()` bez konfigurisanog validatora koristi
  kompatibilni lokalni fallback i može emitovati `verified` sa dummy response;
  `store.owned()` tada proverava lokalne potvrde. Zato odsustvo
  `store.validator` samo po sebi ne dokazuje da se Premium ne otključava. Ono
  znači da receipt nema serversku verifikaciju; stvarni Android/iOS sandbox
  test je i dalje potreban. Prethodnu procenu da je tok verovatno blokiran
  smatram netačnom i ne treba je koristiti.
- Pokušaj Android QA: ADB daemon nije uspeo da se pokrene (`could not read ok
  from ADB Server`), pa nije bilo pristupa emulatoru; iOS StoreKit test nije
  izvršen. Nema transakcijskog dokaza ni aktivnih pretplata.
- Javni Google Play URL za aplikaciju `de.wortwelt.app` vraća listing sa
  dugmetom „Install“, kupovinama u aplikaciji i oznakom „1+ downloads“; listing
  navodi poslednje ažuriranje 25.10.2026. „1+“ je prag, ne tačan broj instalacija.
  Konzola se u otvorenom Edge profilu preusmerila na drugi developer ID i
  prikazala poruku da su taj profil i njegove aplikacije uklonjeni; pošto se ID
  ne poklapa sa ranije WortWelt putanjom, ovo nije dokaz da je WortWelt uklonjen.
  Google Play interne metrike i status pretplate zato ostaju nedostupni iz te
  sesije.

## 2026-12-06 — sedmodnevni besplatan vodič za roditelje

- Javni pretraživački upiti `site:wortwelt.onrender.com/deutsch-lernen WortWelt`
  i `site:wortwelt.onrender.com/deutsches-alphabet WortWelt` nisu vratili
  rezultate. Ovo je signal da indeksacija nije potvrđena, ne dokaz da Google
  nikada neće indeksirati stranice; nema pristupa Search Console-u za tačan
  status.
- Test-first dodat je vodič `/deutsch-im-alltag/` na nemačkom: sedam različitih
  5–10-minutnih porodičnih aktivnosti, smernice bez takmičenja i pritiska,
  štampiva lista za podsetnik, povezani besplatni vodiči i Store linkovi.
  Landing stranica i sitemap sada otkrivaju novu rutu; vodič ima canonical,
  Open Graph/Twitter preview i LearningResource JSON-LD.
- Prvo izvršavanje novog testa palo je očekivano zbog nedostajuće stranice
  (RED); nakon implementacije SEO testovi prolaze: 1 fajl, 13/13.
- Završna verifikacija: `npm test -- --reporter=dot --maxWorkers=1
  --no-file-parallelism` — 13 fajlova, 91/91; `npm run typecheck` — prolazi;
  `CI=true npm run build` — prolazi, PWA precache 21 stavka; `git diff --check`
  — prolazi.
- Google Search Central preporučuje prvenstveno korisnički sadržaj i potvrđuje
  da sitemap može da se pošalje kroz Search Console. Izvori:
  https://developers.google.com/search/docs/fundamentals/creating-helpful-content
  i https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap.
  Sitemap smo ažurirali, ali indeksiranje i rangiranje nisu garantovani;
  vlasnički Search Console pristup je i dalje potreban za podnošenje i merenje.
- Aktivni pretplatnici i realne Android/iOS kupovine i dalje nisu dokazani.
  Javno pretraživanje i lokalni testovi nisu zamena za testiranje prodavnice na
  uređaju.

## 2026-12-06 — ispravka PWA fallback-a za robots i sitemap

- Render dashboard prikazuje commit `720dc23` kao `Live`, a javna ruta
  `/deutsch-im-alltag/` učitava novi sedmodnevni vodič.
- Pri direktnom otvaranju `/sitemap.xml` u PWA-kontrolisanom browseru pojavio se
  početni ekran aplikacije umesto XML-a. Uzrok je `navigateFallback: /index.html`
  bez denylist-e za statične crawler resurse; `robots.txt` je bio izložen istom
  riziku.
- Test-first regresioni test prvo je pao jer u PWA konfiguraciji nije bilo
  izuzetaka. Dodata je `navigateFallbackDenylist` za `/sitemap.xml` i
  `/robots.txt`; produkcioni `dist/sw.js` sada sadrži očekivanu Workbox
  `NavigationRoute` denylist-u. SEO/metadata test 13/13, PWA test 11/11,
  kompletan paket 13 fajlova/92 testa, typecheck, `CI=true npm run build`
  (precache 21 stavka) i `git diff --check` prolaze.
- Ova korekcija je lokalna i još čeka dozvoljeni WortWelt Render deploy; nakon
  toga proveriti sitemap preko browsera bez starog service-worker keša.
- I dalje nema Search Console podataka, Android/iOS transakcije ni broja
  pretplata. Goal od 10.000 korisnika i 500 plaćenih pretplata ostaje aktivan.

## 2026-12-06 — ponovna provera store listinga, pretplate i distribucije

- Javno očitavanje Google Play listinga potvrđuje da je WortWelt dostupan i
  prikazuje `1+ Downloads`, ažuriranje 25.10.2026. i dalje obećanje „A local
  speaking exercise is only available after parental approval“. U trenutnom
  proizvodu nema te govorne funkcije ni mikrofona; tekst mora vlasnik da ispravi
  u Play Console-u. `1+` nije merilo rasta.
- Javno očitavanje Apple listinga potvrđuje verziju 1.2 od 25. oktobra,
  Premium 3,99 € mesečno, oglašenu probu od 7 dana, iOS/iPadOS 15+ i privacy/
  EULA linkove. Store listing i dalje identifikuje jezik kao English, nema
  dovoljan broj ocena za pregled, a stvarni broj korisnika/pretplata nije javno
  dostupan. Izvori: https://play.google.com/store/apps/details?id=de.wortwelt.app
  i https://apps.apple.com/de/app/wortwelt/id6799439071.
- Lokalna release grana registruje `de.wortwelt.app.premium.monthly` kao
  `PAID_SUBSCRIPTION`; CodeMagic i Android store workflow grade sa
  `VITE_COMMERCE_ENABLED=true`. To dokazuje konfiguraciju lokalnog build toka,
  ne da korisnikov uređaj dobija cenu/probu, da se naplata izvrši ili da
  entitlement ostane aktivan. Aktuelni javni listingi su 1.2, dok lokalni
  Android Gradle fajl navodi 1.3 / versionCode 6.
- Ponovljena lokalna provera: `npm test -- --reporter=dot --maxWorkers=1
  --no-file-parallelism` prolazi sa 13 fajlova / 92 testa; `npm run typecheck`
  prolazi; `$env:CI = 'true'; npm run build` prolazi i generiše Workbox PWA sa
  21 precache stavkom. Ovo su testovi i web build, ne dokaz prodajnih testova
  na Apple/Google uređaju.
- `adb devices -l` je video tri lokalna emulatora, ali poziv `adb -s
  emulator-5554 shell pm list packages de.wortwelt.app` nije mogao da startuje
  ADB daemon (`could not read ok from ADB Server`). Nema očitanog instaliranog
  builda ni pokrenute Play License Tester kupovine.
- Render ruta za sitemap nije se mogla očitati iz shell/Web alata (DNS
  `No such host is known`; web alat prijavljuje URL nedostupan). GitHub Actions
  nema run za commit `d60499a`, a commit status nema check-ove; to nije dokaz
  Render deploy-a. Dakle deployment denylist-e i javni sitemap ostaju
  nepotvrđeni.
- Metricool prijavljuje da nijedna mreža nije povezana; Postiz `auth:status`
  vraća da nalog nije autentifikovan. Nije objavljen nijedan organski post.
  Prethodno pripremljeni roditeljski nacrti ostaju lokalni i neciljaju decu.
- Sledeći merljiv korak zahteva: vlasnik poveže zvanični WortWelt roditeljski
  kanal u Metricool/Postiz; odobri/pruži Search Console vlasništvo za sitemap
  i impresije; i obezbedi funkcionalan Android License Tester uređaj i iOS
  StoreKit sandbox/TestFlight nalog. Ne slati račune niti dodavati store tajne
  u Render bez posebne potvrde vlasnika.
- Dodatna Android/iOS paket-provera: `npm run cap:sync` uspeo je; sync je
  pronašao `cordova-plugin-purchase@13.18.0`, a release build helper nalaže
  `VITE_COMMERCE_ENABLED=true` i odbija paket bez
  `de.wortwelt.app.premium.monthly`. Isti ID se vidi u svežim Android/iOS
  public JS bundle-ovima. Ovo dokazuje da je purchase kod uključen u native
  web assets, ne da StoreKit/Play Billing handshake ili eligible free trial
  uspeva na uređaju.
- iOS native sync je završio sa upozorenjima: CocoaPods i `xcodebuild` nisu
  instalirani, pa nije napravljen IPA ni proverena App Store transakcija.
  Android `assembleDebug` nije stigao do Gradle taskova jer wrapper nije mogao
  da razreši `services.gradle.org` (`UnknownHostException`). ADB daemon nije
  mogao da startuje ni na portu 5037 ni na izolovanom 5038, pa nije instaliran
  APK niti izvršena Play test kupovina. Unapred postojeći root `.gradle-home/`
  i `.qa-android-avd-codex/` ostali su netaknuti; obrisan je samo prazan
  `android/.gradle-home/wrapper` cache koji je napravio ovaj pokušaj.
- Pripremljen je novi portrait vizual za roditeljski organski kanal: lisica
  sa karticama Ä/Ö/Ü/ß, bez slogana ili netačnih funkcionalnih tvrdnji. Fajl
  `static/images/wortwelt-special-letters-social-portrait.png` povezan je sa
  prvim nemačkim kalendarskim postom i ugrađen kao responsivna ilustracija u
  `/deutsches-alphabet/`, uz nemački opis za screen reader i caption ka
  besplatnom vodiču. Asset je samo pripremljen; nije poslat niti zakazan jer
  još nema povezanog kanala.
- Test-first proširen je postojeći `/deutsches-alphabet/` vodič — test je prvo
  pao zbog nedostajuće figure/slike, zatim vodič je dobio responsivnu
  ilustraciju, tačan alt tekst, dimenzije i kratak caption. Široki Open Graph
  preview namerno je ostao nepromenjen da se portretna slika ne bi loše kropovala
  pri deljenju linka.
- Verifikacija posle izmene: ciljani metadata testovi 14/14, puni paket 13
  fajlova / 93 testa, `npm run typecheck`, `CI=true npm run build` i
  `git diff --check` prolaze. Produkcioni `dist/images/` sadrži 2,255,613-byte
  PNG ilustraciju (1122×1402; HTML width/height odgovaraju zaglavlju fajla);
  sitemap ruta vodiča već postoji. Javni deploy i indeksacija i dalje nisu
  potvrđeni, a društvena objava nije poslata.

## 2026-12-06 — javni deploy i billing prepreke ponovo provereni

- Render dashboard sada prikazuje `966bd94` kao `Live` za WortWelt Static Site,
  na dozvoljenoj grani `codex/autonomous-stabilization/wortwelt-subscription-links-20260913`.
- Javni `https://wortwelt.onrender.com/deutsches-alphabet/` nakon osvežavanja
  prikazuje novu ilustraciju; HTML `<img>` se učitava kao 1122×1402 i ima
  nemački alt tekst. Prva provera pre završetka deploy-a videla je staru
  verziju; ponovljena provera kanoničke rute posle statusa `Live` potvrdila je
  novu verziju. Indeksiranje u Google-u i dalje nije potvrđeno.
- Javno očitavanje prodavnica istog dana: Google Play prikazuje `1+ Downloads`
  i netačnu rečenicu o nepostojećoj govornoj vežbi; Apple prikazuje iOS 15+,
  premium cenu 3,99 € i nemački tekst, ali je storefront jezik i dalje English.
  Apple navodi da nema dovoljno ocena za pregled. Nije izmenjen nijedan listing.
- Provera Android QA okruženja: APK postoji, ali `adb devices -l` ne uspeva;
  Android Emulator prijavljuje da ne prepoznaje ADB putanju, a `adb nodaemon
  server` prijavljuje da je `127.0.0.1:5037` zauzet. Pokušaj izolovanog porta
  5039 takođe nije pokrenuo ADB. Nije zaustavljen niti menjan proces koji drži
  port; zato nema instalacionog ili Play checkout testa.
- Apple sandbox kupovina nije testirana. Javni IAP opis, kod i unit testovi ne
  dokazuju uspešan checkout, podobnost za 7-dnevnu probu, restore ili aktivan
  broj pretplatnika. Status ostaje `nepotvrđeno` za obe prodavnice.
- Komande ovog očitavanja: `npm test -- --reporter=dot --maxWorkers=1
  --no-file-parallelism` — 13 fajlova / 93 testa; `npm run typecheck` — prošao;
  `$env:CI = 'true'; npm run build` — prošao, PWA precache 21 stavka.
  Nijedna aplikaciona izmena nije napravljena u ovom očitavanju.
- Organski cilj 10.000 korisnika / 500 aktivnih plaćenih pretplata ostaje
  aktivan, bez verifikovanih početnih Store Console metrika. Nema povezanog
  društvenog kanala niti Search Console podataka; nacrti i asset su pripremljeni,
  ali nijedna objava nije poslata.
- Javni `robots.txt` dozvoljava crawling i navodi `https://wortwelt.onrender.com/sitemap.xml`;
  sitemap je dostupan i sadrži osam URL-ova (početna strana i sedam vodiča).
  Ovo potvrđuje tehničko izlaganje URL-ova, ne Google indeksiranje ili rang.

## 2026-12-06 — Apple/Google konfiguracija i cilj rasta

- App Store Connect pretplata `de.wortwelt.app.premium.monthly` prikazuje
  status `Approved`, trajanje 1 mesec i dostupnost u svih 175 teritorija.
  Cenovnik prikazuje Nemačku `3,99 €` i uvodnu ponudu „Free for the first
  week“. To je potvrda Apple konfiguracije, ne transakcije, podobnosti
  konkretnog naloga ili aktivnog broja pretplatnika.
- Google Play Console ranije u ovom očitavanju prikazao je aktivan mesečni
  `premium-monthly` plan i `trial-7d` ponudu, oba u 173 teritorije, cenu za
  Nemačku `3,99 EUR` i uslov za nove korisnike. Ovo potvrđuje konfiguraciju,
  ne naplatu ni korišćenje probe.
- U izvornom kodu `src/config/commerce.ts` i `src/services/subscriptions.ts`
  obe platforme koriste isti ID; native gateway bira Apple App Store ili
  Google Play, čita cenu/probu iz ponude prodavnice i otključava pristup samo
  posle `verified`. Unit testovi pokrivaju ID, cenu/probu, pending/cancelled/
  failed i restore logiku. To nije StoreKit/Play Billing integracioni dokaz.
- Android QA emulator `WortWelt_Subscription_QA:5560` vidi instaliranu
  `de.wortwelt.app` verziju 1.3 (versionCode 6) i otvara aplikaciju. Tok do
  roditeljskog Premium ekrana trenutno je iza roditeljske kapije `4 + 3 = ?`.
  Korisnik je zamoljen da odobri unos odgovora `7`; bez odobrenja kapija se ne
  zaobilazi. Nijedna kupovina nije pokrenuta niti potvrđena.
- Apple sandbox/TestFlight checkout i dalje nije pokrenut. Bez test naloga i
  iOS uređaja ne potvrđuju se kupovina, restore ni trial eligibility.
- Organski cilj 10.000 korisnika / 500 aktivnih plaćenih pretplata ostaje
  aktivan. Pripremljen je `ORGANIC_GROWTH_PLAN.md` sa KPI definicijama i
  bezbednim organskim kanalima. Trenutna osnova ostaje nedovoljna: javno samo
  Google Play `1+`, a aktivni korisnici/plaćene pretplate nepoznati. Metricool
  nema povezan WortWelt nalog, pa nije objavljen post; Google indeksiranje
  nije potvrđeno.
- Verifikacija ove dokumentacione dopune: `npm test -- --reporter=dot
  --maxWorkers=1 --no-file-parallelism` — 13 fajlova / 93 testa; `npm run
  typecheck` — prošao; `$env:CI = 'true'; npm run build` — prošao, PWA precache
  21 stavka; `git diff --check` — prošao nakon uklanjanja whitespace greške.
  Izmene koda aplikacije nije bilo.

## 2026-12-06 — jasniji CTA iz nemačkog vodiča

- Organski pretraživački pregled pokazao je da su besplatni nemački alfabet/
  radni listovi već konkurentna kategorija; zato nije dodata nova tanka SEO
  stranica. Poboljšan je postojeći vodič `static/deutsches-alphabet/` tako da
  posle besplatne vežbe ima vidljivu, mobilno prilagodljivu roditeljsku karticu
  sa odvojenim Google Play i App Store dugmićima.
- Tekst navodi proverene funkcije (30 slova, nemački snimljeni audio, pisanje,
  igre i priče), nedostatak naloga/oglasa/mikrofona i upućuje da cenu/probu
  prikaže odgovarajući store; ne obećava da će svaki korisnik dobiti probu.
- Test-first dokaz: `src/organicMetadata.test.ts` prvo je pao jer CTA nije
  postojao; nakon izmene ciljani test prolazi 15/15. `npm run typecheck` prolazi;
  `$env:CI = 'true'; npm run build` prolazi sa PWA precache od 21 stavke;
  `npm test -- --reporter=dot --maxWorkers=1 --no-file-parallelism` prolazi sa
  13 fajlova / 94 testa; `git diff --check` prolazi.
- Ovo je spremno za objavu na dozvoljenom WortWelt Render kanalu. Tek nakon
  deploy-a proveriti javni HTML, oba izlazna store linka i mobilni prikaz;
  objava ne znači da je SEO indeksiranje niti instalaciona konverzija porasla.
- Render dashboard posle push-a prikazuje commit `06300e5` kao `Deployed` i
  `Live` (24,2 s) na `codex/autonomous-stabilization/wortwelt-subscription-links-20260913`.
  Javni `/deutsches-alphabet/` prvi put je vratio stari tekst iz postojeće
  service-worker keširane stranice; posle punog reload-a DOM sadrži `.app-cta`
  i proverene HTTPS linkove ka Google Play (`de.wortwelt.app`) i App Store
  (`id6799439071`). Dakle objava je aktivna; prvi zastareo prikaz nije bio
  trenutni server HTML. Organski efekat/konverzija još nisu izmereni.

## 2026-12-06 — dodatna provera naplate

- Aktuelni lokalni Android debug artefakt `android/app/build/outputs/apk/debug/app-debug.apk`
  ima `applicationId` `de.wortwelt.app`, `versionName` 1.3 i `versionCode` 6
  (prema `output-metadata.json`, izmena 6. decembra). Izveštaj spajanja
  manifesta uključuje `com.android.vending.BILLING` i zavisnost Google Play
  Billing 9.0.0. Ovo je dokaz za lokalni debug paket, ne za transakciju niti
  nužno za paket dostupan korisnicima.
- Sačuvani release `app-release.aab` je od 25. oktobra 2026; bez čitanja
  produkcionog paketa iz Play Console-a ne može se potvrditi da li se poklapa sa
  današnjim debug kodom. ADB server nije se pokrenuo (`adb.exe: failed to check
  server version: cannot connect to daemon`), a u ovoj sesiji nema aktivnog
  WortWelt emulatora; aktivni emulator je za Slovolov i nije korišćen.
- Direktni Play Console URL za poznati WortWelt developer/app ID u `/u/0` i
  `/u/2` vratio je izbor developer naloga. Jedini izabrani profil pokazuje da
  su profil i aplikacije uklonjeni 12. septembra 2024; nije potvrđeno da je to
  WortWelt nalog, pa status WortWelt aplikacije/pretplate ostaje nepoznat.
- Apple pretplata ima ranije očitanu konfiguraciju, ali ovaj lokalni pregled ne
  sadrži sandbox/StoreKit transakciju; Apple checkout i dalje nije potvrđen.
- Verifikacija lokalnog koda: `npm test -- --reporter=dot --maxWorkers=1
  --no-file-parallelism` — 13 fajlova / 94 testa; `npm run typecheck` — prošao;
  `git diff --check` — prošao. Nije bilo izmena aplikacionog koda.

## 2026-12-06 — javni Store listingi i prioriteti rasta

- Javni [Google Play listing](https://play.google.com/store/apps/details?id=de.wortwelt.app)
  očitan 6. decembra prikazuje `1+` preuzimanja (neprecizna oznaka), poslednje
  ažuriranje 25. oktobra 2026. i engleski opis. Opis još tvrdi da aplikacija
  ima govornu vežbu uz roditeljsko odobrenje; to nije u trenutnom kodu i mora
  biti uklonjeno iz listinga. Nemački nacrt i korektivna engleska formulacija
  postoje u `docs/codex/STORE_LISTING_DRAFT.md`; nije poslat u Console.
- Javni [App Store listing za Nemačku](https://apps.apple.com/de/app/wortwelt/id6799439071)
  prikazuje verziju 1.2 (25. oktobar), IAP `WortWelt Premium` od 3,99 €,
  sedmodnevnu probu opisanu u metapodacima, privacy/EULA URL-ove i iOS/iPadOS
  15+. To potvrđuje javnu konfiguraciju i opis, ne checkout, podobnost naloga,
  restore ili aktivne pretplatnike. App Store ipak klasifikuje jezik kao
  engleski, mada je opis na nemačkom — lokalizacija listinga je konkretan
  organski ASO zadatak za vlasnički nalog.
- Tačan broj korisnika i pretplatnika i dalje nije javan; `1+` nije dovoljan
  početni KPI. Nema ovlašćenog Play naloga u ovoj sesiji (otvara se drugi,
  uklonjeni developerski profil), a Metricool nema povezan zvanični kanal.
  Zato se ne može pouzdano upisati rast, uređivati listing niti objavljivati.
- Nije rađena spoljna izmena. Dokaz za listinge je javno samo-čitanje; linkovi
  vode do zvaničnih prodavnica.

## 2026-12-06 — razlika između Android release-a i ispravljenog lokalnog paketa

- Sačuvani `android/app/build/outputs/bundle/release/app-release.aab`
  (25. oktobar 2026) skeniran je read-only. Nijedan izvršni `.js`, `.json` ili
  `.html` fajl u `base/assets/public/` ne sadrži
  `de.wortwelt.app.premium.monthly`. Manifest release izveštaja ipak uključuje
  `com.android.vending.BILLING`; biblioteka sama nije dovoljna da registruje
  aplikacioni proizvod.
- Današnji `android/app/build/outputs/apk/debug/app-debug.apk` je v1.3 / code 6
  prema `output-metadata.json` i njegov ugrađeni JS sadrži product ID.
  Capacitor asset iz 6. decembra sadrži isti ID, a provereni izraz je
  `Capacitor.isNativePlatform() && !0`, tj. commerce je uključen u taj paket.
  Ovo je lokalni debug dokaz, ne Google Play checkout.
- Javni [Google Play listing](https://play.google.com/store/apps/details?id=de.wortwelt.app)
  prikazuje poslednje ažuriranje 25. oktobra 2026. Datum se poklapa sa starim
  sačuvanim AAB-om, što čini razliku mogućim uzrokom prijavljenog problema sa
  kupovinom, ali nema autoritativnog store bundle hash-a da se potvrdi da je
  baš taj AAB live.
- Build pipeline `scripts/sync-native.mjs` uključuje
  `VITE_COMMERCE_ENABLED=true` i prekida sync ako compiled bundle nema ID;
  `scripts/native-build-env.test.mjs` testira tu zaštitu. Ispravka je zato
  prisutna u trenutnom lokalnom toku, dok stariji release artefakt ostaje bez
  proizvoda. AAB nisam regenerisao niti zamenio, jer release potpis koristi
  keystore poverljive podatke i za stvarni upload je potreban pristup pravom
  Play nalogu.
- Ciljani testovi i typecheck za aplikaciju pokrenuti su pre ove dokumentacione
  dopune; runtime kupovina i dalje zahteva Play license tester/emulator i
  aktuelni release iz Console-a.

## 2026-12-06 — provereni native sync i debug build pokušaj

- `npm run cap:sync` prošao: Vite build sa commerce flagom, kontrola ID-a,
  Capacitor Android/iOS copy i plugin sync. I Android i iOS sveži assets
  sadrže product ID, a compiled `isNativePlatform() && !0` potvrđuje da je
  commerce uključen. CocoaPods i Xcode nisu instalirani, pa iOS native clean/
  build nije pokrenut.
- `android/gradlew.bat :app:assembleDebug --console=plain` pokrenut uz
  `GRADLE_USER_HOME=.gradle-home`: Android plugin, manifest, Java, resource i
  dex zadaci do pakovanja prošli; završni `:app:packageDebug` pao jer postojeći
  `android/app/build/outputs/apk/debug/app-debug.apk` nije bio upisiv. Nije
  obrisan niti zamenjen. Prvi pokušaj bez `GRADLE_USER_HOME` zaustavio se na
  nedozvoljenom pristupu `C:\Users\49162\.gradle`; ni taj direktorijum nije
  menjan.
- Verifikacija: `npm test -- --reporter=dot --maxWorkers=1
  --no-file-parallelism src/services/subscriptions.test.ts
  scripts/native-build-env.test.mjs` — 2 fajla / 11 testova; `npm run
  typecheck` — prošao; `npm run cap:sync` — prošao; `git diff --check` — prošao.
- Nije napravljen svež APK/AAB niti pokrenuta kupovina. Najstariji lokalni
  release AAB i dalje nema product ID; aktualni signed Play release mora se
  proveriti/ponovo izgraditi kroz odgovarajući owner workflow i Play nalog.

## 2026-12-06 — dodatna provera pristupa pretplati

- Browser je sada na Google Play developerskom profilu čiji ID odgovara
  WortWelt aplikaciji. Direktna ruta za `de.wortwelt.app.premium.monthly`
  promenila je naslov prozora na „Izmenite pretplatu | WortWelt“; sadržaj
  stranice nije mogao da se očita zbog greške u snimanju pristupačnog stanja.
  Ovo potvrđuje navigaciju do ciljne stranice, ne aktivnost ponude, cenovnik ili
  ispravnost kupovine. Nije kliknuto na izmene, objavljivanje ni kupovinu.
- CUA snimanje istog Edge prozora takođe je vratilo grešku pri hvatanju
  accessibility stanja; ne navodim nepročitane detalje Console-a kao dokaz.
- Sveža potpuna lokalna verifikacija: `npm test -- --reporter=dot
  --maxWorkers=1 --no-file-parallelism` — 13 fajlova / 94 testa prošla;
  `npm run typecheck` — prošao; `npm run build` — prošao (PWA precache 21
  stavka); `git diff --check` — prošao.
- Android Play checkout i Apple StoreKit checkout nisu potvrđeni. Potrebni su
  vidljiva Console podešavanja i licencni/sandbox test nalog na instaliranoj
  build verziji; sam lokalni test ne može da potvrdi transakciju. Za kupovinu
  ili stvarno terećenje mora se stati pre završnog potvrđivanja i predati
  uređaj vlasniku.
- Nije promenjen kod, store podešavanje niti objava. Nezavisni organski rast
  ostaje nemerljiv bez početnih agregatnih konzolskih metrika i povezanog
  zvaničnog roditeljskog kanala; cilj 10.000 korisnika / 500 plaćenih
  pretplata ostaje aspiracioni, ne ostvaren rezultat.

## 2026-12-06 — javna pretraga i listing provera

- Direktni Google Play listing i dalje prikazuje `1+` (nije precizan broj
  korisnika), update 25. oktobra 2026. i netačnu tvrdnju „local speaking
  exercise“ iako aplikacija ne koristi mikrofon. Listing još nije ispravljen;
  ovo je prioritet za vlasnički Store unos pre skaliranja promocije.
- Zvanični nemački Apple listing danas potvrđuje verziju 1.2, iOS/iPadOS 15+,
  cenu Premium 3,99 € i prikaz probnog perioda od 7 dana; prikazuje i jezik
  „Englisch“, nema dovoljno ocena za pregled i donosi samo osnovno ime
  „WortWelt“. Jezik lokalizacije listinga je zato važan ASO zadatak.
- Pretraga `site:wortwelt.onrender.com WortWelt Deutsch lernen Kinder` nije
  vratila nijednu WortWelt stranicu u dostupnim rezultatima. Ovo nije dokaz
  neindeksiranja, ali potvrđuje da nemamo vidljiv SERP dokaz; Search Console
  impresije i indeksacija ostaju nepoznati.
- Javni listingi i njihova pretraga provereni su 2026-12-06; izvori su navedeni
  u `docs/codex/ORGANIC_GROWTH_PLAN.md`. Nije menjano ništa u App Store
  Connect-u, Play Console-u ili na Render-u.

## 2026-12-06 — ponovljeno poređenje Android paketa

- Direktno skeniranje trenutno sačuvanih paketa potvrdilo je da je
  `android/app/build/outputs/bundle/release/app-release.aab` od 25. oktobra
  2026 (13.055.227 bajtova) bez ID-a
  `de.wortwelt.app.premium.monthly` u svih 10 `base/assets/public` JS/JSON/HTML
  fajlova. Lokalni debug APK od 6. decembra (v1.3, versionCode 6) sadrži isti
  ID u assetima.
- Zvanični Play listing i dalje navodi update 25. oktobra. Poklapanje datuma
  čini taj stari AAB verovatnim izvorom problema naplate, ali ne dokazuje da je
  isti binarni fajl postavljen na Play — nema dostupnog bundle hash-a sa
  Console-a.
- Ovo je jači dokaz od same konfiguracije plana: trenutni sačuvani release
  bundle nema aplikacioni proizvod, dok lokalni noviji debug bundle ima.
  Ipak, bez licencnog Play testa nije provereno da li novi bundle pravilno
  otvara ponudu, prihvata transakciju i vraća pravo posle reinstalacije.
- Nije regenerisan ni zamenjen signed release AAB, nije pristupano keystore
  tajnama i nije poslato izdanje u Play. Potrebna je nova owner-autorizovana
  signed store verzija i test kupovine u Play licencnom toku.

## 2026-12-06 — javna landing stranica i sitemap provereni

- Direktno je otvoren `https://wortwelt.onrender.com/deutsch-lernen/` i
  potvrđen posebni nemački landing, oba store CTA linka, privacy poruka,
  odricanje od mikrofona/oglasa/konta i link ka besplatnom 7-dnevnom planu.
- Direktno je otvoren i `/deutsches-alphabet/`: vodič ima stvarnu vežbu,
  ilustraciju, CTA za Google Play/App Store, privacy i support linkove.
- `static/sitemap.xml` ima 8 javnih URL-ova; svaki od 8 vodi na postojeći
  statički HTML sa naslovom. `static/robots.txt` dozvoljava crawl i upućuje na
  sitemap. To potvrđuje lokalno mapiranje i dve žive rute, ne indeksaciju.
- Dostupni rezultati pretrage nisu prikazali WortWelt sajt; bez Search Console
  podataka impresije, klikovi i index status ostaju nepoznati.
- Nije rađena spoljna izmena. Provera je dokumentaciona; lokalne SEO stranice
  i postojeći Render sadržaj nisu menjani.

## 2026-12-06 — unapređen naslov glavne PWA stranice

- Test-first promena: dodata su očekivanja da glavni dokument sadrži nemački
  naslov za „Deutsch lernen für Kinder“ i eksplicitni `robots=index,follow`;
  ciljani test je prvo pao na prethodnom naslovu `WortWelt`.
- `index.html` sada koristi naslov „Deutsch lernen für Kinder: Buchstaben &
  Geschichten | WortWelt“ za dokument i Open Graph naslov, uz eksplicitnu
  indeksabilnost. Canonical root, sadržaj, cena aplikacije i JSON-LD ponuda
  nisu menjani.
- Provere: `npm test -- --reporter=dot --maxWorkers=1 --no-file-parallelism
  src/organicMetadata.test.ts` — 15/15; kompletno `npm test -- --reporter=dot
  --maxWorkers=1 --no-file-parallelism` — 13 fajlova / 94 testa; `npm run
  typecheck` — prošao; `npm run build` — prošao, PWA precache 21 stavka;
  `git diff --check` — prošao.
- Izmena je lokalna i još nije objavljena na Render-u. Nema dokaza da će
  naslov promeniti rangiranje; treba ga proveriti nakon javnog deploy-a i
  Search Console očitavanja.

## 2026-12-06 — potvrđena Render objava i pretplatni rizik

- Render servis `wortwelt` automatski je objavio commit
  `3f90cb0181e220fb8844b17563b78ad318082ca3` sa statusom „Deploy succeeded | Live“
  (6. decembar 2026, 15:59 CET). Produkcioni `https://wortwelt.onrender.com/`
  vraća novu nemačku naslovnu stranicu i aplikacioni početni ekran. Time se
  ispravlja prethodna napomena da naslov još nije objavljen; objava je sada
  potvrđena, ali Search Console impresije/rangiranje ostaju nepoznati.
- Render build log prijavio je 19 npm audit nalaza: 1 low, 7 moderate, 8 high,
  3 critical. Nije pokrenut automatski `npm audit fix`; potrebno je pregledati
  konkretne advisories i transitive putanje pre bezbedne nadogradnje.
- Lokalni release AAB ostaje stari paket bez ID-a pretplate, dok noviji debug
  paket ima ID. Izvršni kod registruje Google Play/Apple pretplatu i otključava
  pristup samo posle verifikacije; unit testovi prolaze, ali nema dokazive
  StoreKit/Play licencne transakcije. Release nije zamenjen niti poslat u
  prodavnice. Sledeći bezbedan korak je test na instaliranom sandbox/licencnom
  paketu; stvarnu kupovinu ne potvrđivati bez vlasnika.

## 2026-12-06 — Android kandidat 1.4 sa ID-om pretplate

- Android kandidat je podignut sa `versionCode 6 / 1.3` na `7 / 1.4`, uz
  regresionu proveru u `src/androidReleaseSigning.test.ts`. Test je najpre
  pao na staroj verziji; nakon promene ciljani Android testovi prolaze (2 fajla,
  6 testova), a typecheck prolazi.
- `npm run cap:sync` je uspeo i uključio `cordova-plugin-purchase@13.18.0`;
  Capacitor je sinhronizovao Android i iOS sadržaj. Na Windows-u nije
  instaliran CocoaPods ni `xcodebuild`, pa iOS arhiva nije napravljena.
- `android/gradlew.bat --no-daemon --gradle-user-home .gradle-home -p android
  bundleRelease` — `BUILD SUCCESSFUL`; kandidat je potpisan lokalnim upload
  ključem. `jarsigner -verify` je uspeo (`jar verified`), uz upozorenja da je
  sertifikat self-signed/nepouzdano ukorenjen i bez timestamp-a. Play Console
  mora još da potvrdi da se fingerprint poklapa sa očekivanim upload ključem.
- AAB `android/app/build/outputs/bundle/release/app-release.aab` (15.232.647
  bajtova) sadrži `de.wortwelt.app.premium.monthly` u javnom JS bundle-u.
  Prethodni AAB od 25. oktobra (13.055.227 bajtova) sačuvan je netaknut kao
  `app-release-before-1.4-20261025.aab`; SHA-256 kopije se poklopio sa
  originalom. Release `versionCode 7` nije instaliran kroz Play licencni tok,
  nije poslat u Console i nije dokaz transakcije.
- Potpuni `npm test -- --reporter=dot --maxWorkers=1 --no-file-parallelism`
  prolazi: 13 fajlova / 94 testa. `npm run typecheck`, `npm run build` preko
  `cap:sync` i `git diff --check` prolaze.
- Gradle je upozorio da Android Gradle Plugin 8.7.2 nije testiran sa
  `compileSdk 36`; build je ipak uspeo. Nije rađena automatska nadogradnja
  plugina.
- Apple pretplata i dalje ima samo Store listing/setup i unit dokaze; nema
  sandbox/TestFlight checkout-a. Obe platforme ostaju bez potvrđene kupovine i
  restore-a na uređaju.

## 2026-12-06 — Play Console production i rast očitani uživo

- WortWelt production track je aktivan/100% rollout. Najnovija objavljena
  verzija: `1.3` / `versionCode 6`, 28. oktobar 2026, target API 36. Play
  Console prikazuje 2 instaliranja i produkcionu dostupnost samo u Austriji,
  Nemačkoj i Švajcarskoj. Ove dve instalacije nisu isto što i jedinstveni
  korisnici ili mesečno aktivni uređaji.
- Dashboard acquisition, first-open i monthly active devices pokazuje `-`.
  Cilj 10.000 korisnika/500 pretplata zato ostaje bez validnog agregatnog
  početnog broja.
- Isti Play nalog potvrđuje da je mesečni base plan i trial aktivan u 173
  teritorije; Germany 3,99 EUR/mesec, trial 7 dana za novog kupca. Plan je
  šire dostupan od aplikacije: app production je samo 3 teritorije. Nije menjana
  produkciona dostupnost.
- Produkcioni versionCode6 odgovara verziji lokalnog starog AAB-a bez product ID,
  ali nema bundle hash poređenja; live binary identitet nije dokazan. Novi
  versionCode7/1.4 AAB sa ID-om pretplate nije poslat na Play.
- Android QA: `.qa-android-avd-codex` sadrži zaseban `WortWelt_QA_PlayStore`.
  ADB daemon nije uspeo da se pokrene ni na default ni na portu 5038. AVD log
  javlja potrebu za hardverskom akceleracijom / proverom Hyper-V i Windows
  Hypervisor Platform. Nije diran aktivni Slovolov emulator.
- App Store Connect nalog je bio autentifikovan, ali direktna ruta
  pretplatne grupe prikazuje prazan glavni sadržaj. Nema novog Apple statusa,
  sandbox checkout-a ili broja plaćenih pretplatnika.
- Metricool read-only `getBrandSettings` vratio je `This brand doesn't have any
  social network connected yet`. Nije zakazana niti objavljena društvena objava.
- Izvori: direktni Play Console app dashboard, production release details,
  production country availability, subscription/base plan i `trial-7d` ponuda;
  Metricool brand settings; Android emulator logovi iz WortWelt QA foldera.

## 2026-12-06 — ponovljena provera prodavnice i kupovnog toka

- Ponovo direktno proverena Google Play produkciona kartica: najnovija aktivna
  verzija je i dalje `WortWelt 1.3` / `versionCode 6`; Console prikazuje 2
  instaliranja, dostupnost u 3 zemlje/regije i nema prijavljenih korisničkih
  crash/ANR podataka. Nije izvršena promena u Play Console-u.
- Ponovo proverena konfiguracija proizvoda `de.wortwelt.app.premium.monthly`:
  aktivan mesečni `premium-monthly` i aktivna `trial-7d` ponuda u 173
  zemlje/regije. Ovo je provera podešavanja, ne sandbox transakcije.
- Pročitan je lokalni izvršni kupovni tok: registruje isti product ID za
  Google Play ili Apple StoreKit prema Capacitor platformi; traži verifikaciju
  receipt-a pre završetka transakcije; Premium se otključava tek za `verified`,
  a restore radi preko store API-ja. Unit testovi pokrivaju ova pravila, ali
  ne simuliraju serversku/store naplatu.
- Apple nalog je autentifikovan, ali i Subscription i Distribution stranice
  prikazuju samo globalno zaglavlje/podnožje bez App Store sadržaja. Apple
  status proizvoda, Sandbox kupovina i restore zato ostaju neprovereni.
- Provereno povezivanje izvora rasta: Windsor.ai/Search Console nije instaliran;
  prethodna predložena konekcija još nije prihvaćena. Metricool i dalje javlja
  da nema povezanu društvenu mrežu za bilo koji brend. Nisu zakazivane niti
  objavljivane objave.
- Lokalna regresiona provera: `npm test -- --reporter=dot --maxWorkers=1
  --no-file-parallelism` — 13 fajlova / 94 testa prošla; `npm run build` —
  `tsc -b` i Vite build prošli, PWA precache 21 stavka. Izvor: direktni Play
  Console (pretplata i production), direktni App Store Connect ekran,
  Metricool brand settings i lokalni WortWelt testovi; očitano 2026-12-06.
- Zaključak ostaje nepromenjen: Android plan je podešen, ali aktivni binary je
  stariji od lokalnog 1.4 kandidata; Android/Apple checkout i broj aktivnih
  plaćenih pretplatnika nisu dokazani. Nema potvrđenog organskog reach-a jer
  izvori analitike i društveni kanali nisu povezani.

## 2026-12-06 — Search Console zahteva verifikaciju vlasništva

- Direktno otvoren Search Console za URL-prefix property
  `https://wortwelt.onrender.com/` pod prijavljenim Google nalogom
  `ivicatrajkov702@gmail.com`. Console vraća „nemate pristup ovom proizvodu” i
  nudi korak „Verifikujte vlasništvo”. Nisu menjana podešavanja niti pokrenuta
  verifikacija.
- Sada je precizno poznato zašto SEO metrike nisu dostupne: property nije
  verifikovan za ovaj nalog. Impresije, klikovi, upiti i indeksaciono stanje
  ostaju nepoznati. Sledeći korak je vlasnička verifikacija preko Search
  Console-a; zatim možemo ponovo očitati organski učinak i prilagoditi postojeće
  vodiče stvarnim pretragama.
- Izvor: Search Console URL-prefix property, očitan 2026-12-06 u aktivnoj
  korisničkoj sesiji. Samo pročitano stanje, bez spoljne izmene.

## 2026-12-06 — ponovljena produkciona i billing provera

- Direktni Google Play Console production dashboard ponovo prikazuje aktivnu
  verziju `WortWelt 1.3`, samo 3 zemlje/regije i 2 instaliranja. Ovo potvrđuje
  da lokalni 1.4 / `versionCode 7` kandidat još nije produkcioni binary;
  prodajni tok iz kandidata ne može se pripisati korisnicima verzije 1.3.
- Google Play Console prikazuje pretplatu
  `de.wortwelt.app.premium.monthly`, aktivan mesečni `premium-monthly` plan i
  aktivnu `trial-7d` ponudu, svaki u 173 zemlje/regije. To potvrđuje
  konfiguraciju ponude, ne uspešan checkout, korišćenje probe ni aktivne
  pretplatnike.
- App Store Connect je autentifikovan, ali direktna stranica pretplata učitava
  samo navigaciju i podnožje; status IAP proizvoda, verzije sa kupovnim tokom,
  Sandbox checkout, restore i aktivni kupci zato nisu dokazani.
- Ponovljen Android QA preflight: `adb devices -l` nije mogao da se poveže sa
  ADB daemon-om. `emulator -list-avds` nema WortWelt AVD, a `emulator
  -accel-check` vraća kod 1 sa zahtevom da Hyper-V i Windows Hypervisor
  Platform budu omogućeni. Jedini aktivni AVD pripada Slovolov-u i nije diran.
  Nisu unesene kupovine niti su napravljene stvarne naplate.
- Lokalna provera `npm test -- --reporter=dot --maxWorkers=1
  --no-file-parallelism` prolazi: 13 fajlova / 94 testa. `npm run build`
  prolazi (`tsc -b`, Vite i PWA precache 21 stavka). To dokazuje lokalnu
  integraciju i build, ne Play Billing ili StoreKit transakciju.
- Organski cilj ostaje 10.000 korisnika i 500 aktivnih plaćenih pretplata.
  Tačan početni broj ostaje nepoznat; Play prikazuje 2 instaliranja, Apple
  analitika nije očitana, Search Console vlasništvo nije potvrđeno, a
  Metricool nema povezan WortWelt kanal. Nije objavljena društvena objava.
- Izvori: direktni Google Play Console production i subscription stranice,
  direktni App Store Connect subscriptions ekran, Windows Android SDK
  preflight i lokalni test/build komandni izlazi; očitano 2026-12-06.
- Jednokratna javna pretraga `site:wortwelt.onrender.com/deutsch-lernen
  WortWelt` i `site:wortwelt.onrender.com/deutsches-alphabet WortWelt` nije
  vratila rezultate. Ovo nije dovoljan dokaz da stranice nisu indeksirane;
  Search Console vlasništvo i dalje nedostaje, pa impresije, upiti i stanje
  indeksacije ostaju nepoznati.

## 2026-12-06 — pripremljen novi organski materijal

- Kreirana je originalna vertikalna 4:5 ilustracija WortWelt lisice uz knjigu,
  koristeći postojeću lokalnu maskotu samo kao identitetsku referencu. Asset je
  sačuvan u `static/images/wortwelt-family-reading-social-portrait.png`.
- Dodat je šesti nemački nacrt objave namenjen roditeljima, sa alt tekstom i
  linkom ka `/deutsch-lernen/`. Nije objavljen; nedostaje potvrđen zvanični
  roditeljski kanal i provera da li je javni link indeksiran.
- Dodata je regresiona provera da nacrt, odredišni link i PNG asset ostanu
  povezani. Ciljani test: `npm test -- --reporter=dot --maxWorkers=1
  --no-file-parallelism src/organicMetadata.test.ts` — 16 testova prolazi.
- Potpuna lokalna provera: `npm test -- --reporter=dot --maxWorkers=1
  --no-file-parallelism` — 13 fajlova / 95 testova prolaze; `npm run build`
  prolazi, uključujući TypeScript, Vite i PWA generisanje; `git diff --check`
  prolazi. Potvrđeno je da je slika kopirana u `dist/images/`.
- Ovo je spreman organski sadržaj, ne objava niti dokaz novih instalacija;
  metrike i cilj 10.000 korisnika / 500 pretplata ostaju nepromenjeni.

## 2026-12-06 — nova ilustracija povezana sa javnim ulazom

- Nova 4:5 ilustracija lisice sada je prikazana na `/deutsch-lernen/` uz
  roditeljsku poruku i CTA-e ka obe prodavnice. Ista slika je postavljena kao
  Open Graph preview za deljenje; deklarisane su stvarne dimenzije 1122×1402
  i tekstualni opis slike.
- Render dashboard potvrđuje servis `wortwelt` povezan sa GitHub repozitorijumom
  `angro-scraper/wortwelt` i granom
  `codex/autonomous-stabilization/wortwelt-subscription-links-20260913`, sa
  Auto-Deploy uključenim. Pre promene je poslednji uspešan deploy bio commit
  `fe11fad`, tako da je live stranica tada imala staru ilustraciju.
- Regresiona provera je prvo pala na starom OG assetu/markup-u, pa prolazi posle
  izmene: `npm test -- --reporter=dot --maxWorkers=1 --no-file-parallelism
  src/organicMetadata.test.ts` — 17 testova. `npm test -- --reporter=dot
  --maxWorkers=1 --no-file-parallelism` prolazi: 13 fajlova / 96 testova.
  `npm run build` prolazi, uključujući TypeScript i PWA; novi PNG je prisutan u
  `dist/images/`; `git diff --check` prolazi.
- Commit `55ba3c6` je push-ovan na postojeću WortWelt deploy granu.
  Render je prikazao isti commit kao `Live / Deployed` (oko 22 sekunde), a
  osveženi javni `/deutsch-lernen/` zaista prikazuje hero ilustraciju sa
  alt tekstom, caption-om i linkovima ka prodavnicama.
- Rast još nije izmeren niti dokazan: Search Console verifikacija i zvanični
  društveni kanal i dalje nedostaju; korisnički/pretplatnički ciljevi ostaju
  aktivni.

## 2026-12-06 — ponovna provera billing-a i Android QA blokada

- Ciljani testovi `npm test -- --reporter=dot --maxWorkers=1
  --no-file-parallelism src/services/subscriptions.test.ts
  src/subscriptionDisclosure.test.tsx` prolaze: 2 fajla / 14 testova. Oni
  pokrivaju prikaz ponude, verified/pending/cancelled/failed stanja, restore i
  obelodanjivanje uslova. Ovo su testovi upravljačkog koda, ne StoreKit/Play
  checkout transakcije.
- Read-only `adb devices -l` nije mogao da pokrene ADB server (`failed to check
  server version: cannot connect to daemon`); nije resetovan daemon i nije
  diran trenutno otvoren Slovolov emulator. Zato nema novog uređajskog dokaza
  za Google Play checkout.
- Apple App Store Connect checkout nije ponovljen: u ovom toku nije dostupan
  potvrđen iOS sandbox/TestFlight uređaj i korisnik. Stvarni trial, naplata,
  restore i stanje pretplatnika i dalje su nepotvrđeni na obe platforme.
- U lokalnom, Git-ignorisanom `.github/` sadržaju
  uočen je Google Play AAB workflow koji referencira `SLOVOLOV_*` keystore
  tajne i Slovolov naziv artefakta. Taj sadržaj nije praćen u Git-u, pa nije
  forsiran u commit ni objavljen. Ne sme se koristiti za WortWelt potpisivanje;
  potreban je odvojeni WortWelt upload ključ i zasebno versionisano odobrenje
  pre nego što se napravi/pošalje Play AAB.
- Organski cilj ostaje 10.000 korisnika i 500 aktivnih plaćenih pretplata;
  broj korisnika i pretplatnika nema pouzdanu novu vrednost. Search Console
  vlasništvo i zvanični roditeljski kanal još nisu dostupni.

## 2026-12-06 — aktuelna kontrolna provera rasta i billing kandidata

- Ponovljena puna lokalna provera na grani
  `codex/autonomous-stabilization/wortwelt-subscription-links-20260913`:
  `npm test -- --reporter=dot --maxWorkers=1 --no-file-parallelism` prolazi
  (13 fajlova / 96 testova), a `npm run build` prolazi (TypeScript, Vite i PWA).
- Proveren native build tok: `scripts/native-build-env.mjs` forsira
  `VITE_COMMERCE_ENABLED=true`; sync zatim proverava da bundle sadrži
  `de.wortwelt.app.premium.monthly`. Codemagic YAML takođe uključuje commerce
  flag. Android lokalni kandidat je 1.4 / `versionCode 7`; iOS projekat je
  1.2 / build 7. Ovo je lokalna konfiguracija, ne potvrda da su ti binari
  dostupni testerima ili da je kupovina uspešna.
- Ponovo utvrđena granica validacije: nema WortWelt Android emulatora/uređaja
  (otvoren je samo Slovolov emulator, koji nije diran), nema iOS sandbox uređaja
  i nema otvorene vlasničke Play/App Store konzole. Ne može se potvrditi stvarni
  checkout, 7-dnevna trial podobnost, obnova, otkazivanje ili restore.
- Nije dostupno novo pouzdano očitavanje korisnika, store konverzije ili plaćenih
  pretplata; javna Play oznaka `1+` nije pogodna za praćenje cilja 10.000/500.
  Nema Search Console/GSC podataka ni povezanog zvaničnog WortWelt roditeljskog
  kanala, zato impresije, klikovi i doseg ostaju nepoznati i objave nisu slane.
- Cilj ostaje aktivan. Sledeći merljiv korak zahteva: vlasnički GSC verifikacioni
  fajl ili nalog (bez deljenja lozinke), jedan WortWelt uređaj/tester po platformi
  sa sandbox/test access-om, i agregatne prodavnica metrike sa istim periodom.

## 2026-12-06 — direktna provera javnih prodavnica i ispravka listing audita

- Direktni Google Play UI prikazuje `1+ Downloads`, update 25.10.2026, dva
  screenshota, developer `Amia Technologies`, kratak nemački opis bez
  mikrofonske/govorne funkcije, i deklaracije „Keine Daten erhoben“ / „Keine
  Daten werden mit Drittunternehmen geteilt“. Dugme pune sekcije opisa se nije
  otvorilo; raniji nalaz da puna verzija opisuje govornu vežbu zato trenutno
  nije potvrđen. Ažurirani su snapshot, organic plan i listing audit da ne daju
  zastareo zaključak kao činjenicu.
- Javni App Store DE prikazuje WortWelt 1.2 (25. oktobar), iOS/iPadOS 15+,
  Premium IAP 3,99 €, 7-dnevnu probu u opisu, nedovoljno ocena za rezime i
  lokalizaciju jezika `EN Englisch`. To je konkretna ASO mana; nije bilo izmene
  App Store Connect metapodataka.
- Storelisting nacrt sada razdvaja potvrđeni kratki Play opis od
  nepotvrđene pune verzije i predlaže proveru Console preview-a umesto da traži
  slepu izmenu.
- Provere posle dokumentacionih izmena: `npm test -- --reporter=dot --maxWorkers=1
  --no-file-parallelism` prolazi (13 fajlova / 96 testova), `npm run build`
  prolazi, `git diff --check` prolazi. Nije izvršena store/social spoljna izmena.

## 2026-12-06 — read-only store analytics checkpoint

- Play Console release details: production izdanje 1.3 / `versionCode 6`,
  objavljeno 28. oktobra, rollout 100%, dostupno u 3/3 zemlje; release screen
  pokazuje „available to 2 users“. Closed Testing trenutno nema 1.4 kandidata:
  jedan track poslednje je ažuriran 11. septembra, a drugi nema izdanje.
- Play Growth Overview: poslednjih 28 dana 12 device views (-48%); device
  acquisition, first-open devices, monthly active devices i 7-day retention su
  „data unavailable“. Konzola pokazuje istraživačkih `+1` user acquisitions u
  poslednjih 90 dana. Store listing conversion 100% je prikazano bez dostupnog
  imenitelja, ne koristiti kao pouzdanu stopu.
- Play monetization dashboard: revenue 0,00 EUR u poslednjih 28 dana; monthly
  active buyers nedostupni; premium-device buyer conversion 0%; cancellations 0;
  1 subscription je konfigurisana. Plan/offer ostaju aktivni, ali checkout nije
  dokazan.
- App Store Connect Analytics: u poslednjih 90 dana 17 first-time downloads,
  2,3k impressions, 51 product-page view, conversion 1,09% daily average i 13
  updates. Paying users, IAP, active/paid subscription plans, offer starts i MRR
  su „Not Enough Data“; zato nema dokaza o aktivnoj Apple naplati.
- Ne sabirati Google `+1` i Apple `17` kao korisnike zbog različitih definicija i
  perioda. Nisu izvršene promene trackova, prodavnica ili store podataka.

## 2026-12-06 — Apple organski izvor akvizicije

- Apple Acquisition Sources za 6. septembar–4. decembar prikazuje od 17
  first-time downloads: 12 App Store Search, 3 App Store Browse, 1 App Referrer,
  1 Unavailable. Product-page views po izvoru su `-`; ne mogu da se izvedu
  ključne reči iz ovog izveštaja.
- Glavni dokazivi organski kanal u Apple-u je Search. Sledeći lokalni ASO
  milestone: poravnati nemačku jez. lokalizaciju i relevantne metadata predloge;
  unos u App Store Connect mora ostati vlasnički korak. Izmeriti isti 90-dnevni
  prozor posle obrade da se poređenje ne meša s različitim periodima.

## 2026-12-06 — naplata i status iOS verzije

- App Store Connect verzija 1.2 je `Ready for Distribution`, koristi build 7 i
  automatsko puštanje je podešeno za 6. decembar u 19:00 po lokalnom vremenu.
  Ovo je konzolni status, ne dokaz kupovine.
- App Store Connect TestFlight build 7 metadata prikazuje `Localizations:
  English`. Git istorija utvrđuje razlog: Xcode `developmentRegion=de` je
  promenjen 5. decembra, a `CFBundleLocalizations=de` dodat 6. decembra; build 7
  je pripremljen/uploadovan 25. oktobra, pre obe ispravke. Build 7 očekivano ne
  sadrži nemačku deklaraciju. Nije bilo IPA artefakta u checkout-u za pregled;
  sledeći novi IPA mora potvrditi German u App Store Connect build metapodacima.
- Play Console u zadnjih 28 dana: prihod 0,00 EUR, premium-device buyer
  conversion 0%, aktivni kupci nedostupni. Apple subscription analytics je
  `Not Enough Data`. Nema potvrde da je ijedna stvarna probna/plaćena transakcija
  prošla.
- Unit testovi billing gateway-a i entitlement toka pokrivaju verified,
  pending, cancelled, failed i restore slučajeve, ali nisu StoreKit/Play test.
- Po Android QA skill postupku, očitavanje `adb devices -l` pokušalo je da
  pokrene daemon, ali se zaglavilo na startu (`daemon not running; starting now
  at tcp:5037`) i prekinuto je bez promene podešavanja. Poznati otvoreni emulator
  je Slovolov QA i nije korišćen. Potreban je WortWelt sandbox uređaj/AVD.
- Provere konfiguracije: `scripts/sync-native.mjs` forsira
  `VITE_COMMERCE_ENABLED=true`, gradi bundle i proverava product ID pre
  Capacitor sync-a; Codemagic iOS workflow takođe postavlja commerce flag.
  Time je potvrđena lokalna konfiguracija, ne prodavnički runtime checkout.
- SEO/akvizicija: Apple Search 12/17 first-time downloads (6. sep–4. dec),
  Browse 3, referrer 1, unavailable 1. To je glavni merljiv organski kanal;
  nema konkretnih keyword podataka. Snapshot i plan ažurirani ovom osnovom.
- Zvanična Apple metadata dokumentacija kaže da App Store keywords imaju limit
  100 karaktera/bajtova, treba da budu relevantne, bez duplikata iz imena ili
  podnaslova. Trenutno zabeleženi live keywords `deutsch lernen,kinder,alphabet,
  buchstaben,lesen,schreiben,zählen,lernen` imaju duplikate `deutsch`/`lernen`
  iz podnaslova „Deutsch lernen mit Spaß“ i ponavljaju `lernen`. Lokalni draft
  `store-listing/apple/de-DE/keywords-proposal.txt` izbegava preklapanje i ima
  93 UTF-8 bajta. Predlog nije poslat niti potvrđen kroz store eksperimente.
- Smernica proverena: https://developer.apple.com/app-store/product-page/ i
  https://developer.apple.com/app-store/search/ .
- Test-first evidencija: nov test je prvo pao jer predlog fajl nije postojao
  (ENOENT), zatim je prošao sa dodatim kandidatom; puna komanda
  `npm test -- --reporter=dot --maxWorkers=1 --no-file-parallelism` prolazi sa
  13 fajlova / 97 testova; `npm run build` i `git diff --check` prolaze.
- Nije poslat metadata niti pokrenut Codemagic upload. Push ove grane bi
  aktivirao iOS workflow koji upload-uje build u App Store Connect; zbog pravila
  da nema nenajavljenih store write radnji, kandidat ostaje lokalni dok se ne
  usaglasi izdanje i potvrdi novi binary.
- Javni App Store listing ponovo je read-only otvoren 6. decembra u 18:19
  Europe/Berlin: i dalje pokazuje `Sprache EN Englisch`, verziju 1.2 od
  25. oktobra, iOS/iPadOS 15+, IAP 3,99 € i da nema dovoljno ocena za pregled.
  Opis je nemački, ali deklarisani bundle jezik nije; javna stranica još ne
  pokazuje ispravku. Izvor: https://apps.apple.com/de/app/wortwelt/id6799439071 .
- Android billing native config je dodatno statički potvrđen: app manifest
  traži `com.android.vending.BILLING`, `res/xml/config.xml` mapira
  `InAppBillingPlugin` na `cc.fovea.PurchasePlugin`, source je prisutan u
  Cordova module-u, a `cordova_plugins.js` clobber-uje `CdvPurchase`.
- Prvi lokalni `assembleDebug` nije mogao da preuzme `gradle-8.11.1-all.zip`
  zbog `UnknownHostException: services.gradle.org`. Ponovljen je sa već
  keširanim wrapper-om iz `.gradle-home` i `--offline`: `BUILD SUCCESSFUL`,
  88 actionable tasks (32 executed), uključujući Java compile za
  `PurchasePlugin.java` i `:app:assembleDebug`. Gradle je upozorio da AGP
  8.7.2 još nije testiran sa compileSdk 36; build ipak prolazi. Nije pokrenut
  drugi emulator niti store kupovina.
- Iz lokalnog debug APK-a `aapt` potvrđuje package `de.wortwelt.app`,
  `versionName=1.4`, `versionCode=7`, `compileSdkVersion=36` i uključenu
  dozvolu `com.android.vending.BILLING`. Ovo potvrđuje sastavljanje native
  kandidata i billing dozvole, ne ponudu dostupnu u Play Store-u, cenu, testnu
  naplatu, trial podobnost ili restore.
- Nije izvršena Store/Play/Render/social promena. Cilj 10.000 korisnika i 500
  aktivnih plaćenih pretplata ostaje aktivan; metrički napredak ostaje daleko od
  cilja i sa nepoznatim aktivnim korisnicima/platiocima.
- Provere posle ovih dokumentacionih dopuna: `npm test -- --reporter=dot
  --maxWorkers=1 --no-file-parallelism` prolazi (13 fajlova / 96 testova);
  `npm run build` prolazi (TypeScript + Vite/PWA); `git diff --check` prolazi.
- Roditeljski organski rast: dodat je `shareWortWelt` servis sa iOS/Android
  sistemskim deljenjem i clipboard rezervom za javni nemački vodič. Poziv je
  dostupan samo iza roditeljske matematičke kapije; nema poziva za kontakte,
  identifikatore, analitiku ili dečji UI. Regresioni testovi pokrivaju native
  share, fallback kopiranje, korisničko otkazivanje i nedostupan clipboard, a
  UI test potvrđuje roditeljsko ograničenje i prikaz uspeha.
- Provere za ovu izmenu: `npm test -- --run src/services/parentShare.test.ts
  src/WortWeltApp.test.tsx` prolazi (2 fajla / 33 testa); puna komanda
  `npm test -- --run` prolazi (14 fajlova / 102 testa); `npm run build`
  prolazi (TypeScript + Vite/PWA). Izmena je lokalna i nije objavljena.
- Ponovljen Android QA pokušaj: `adb devices -l` jednom je naveo
  `emulator-5554` kao povezan, ali naredni `adb shell` pozivi i novo listanje
  uređaja nisu vratili rezultat ni nakon čekanja. Nije instaliran APK, nije
  pokrenuta kupovina i nijedan drugi emulator nije menjan. Zato i dalje nema
  uređajskog dokaza za Play Billing.
- Billing status ostaje: lokalni native kandidat je statički sastavljen uz
  plugin i `BILLING` dozvolu, a unit testovi proveravaju pretplatni lifecycle;
  Play Console konfiguracija osnovnog paketa/probe je potvrđena iz ranijeg
  očitavanja. Produkcioni Play listing/version snapshot je stariji od lokalnog
  kandidata, a Apple nema sandbox/TestFlight transakciju u dokazima. Za sada
  nije potvrđeno da checkout, 7-dnevna proba, restore ili naplata rade stvarnim
  nalogom na ijednoj platformi.
- Organski ASO predlog: pošto lokalni Google Play naslov ostaje samo „WortWelt“,
  dodat je testiran kandidat „WortWelt: Deutsch für Kinder“ (28/30 znakova) i
  kratki opis „Deutsch lernen für Kinder: Buchstaben, Zahlen, Spiele und
  Geschichten.“ (69/80 znakova). Kandidat je samo u nacrtu; nije unet u Play.
  Regresioni test je prvo pao zbog nedostajućeg predloga, pa prolazi posle
  izmene. `npm test -- --run` sada prolazi sa 14 fajlova / 103 testa, a
  `git diff --check` prolazi. Nije izvršena objava.
- Identifikacija Android emulatora: lista Windows aplikacija pokazuje da je
  jedini vidljivi AVD `Slovolov_QA_Pixel_7_Clean_20261206`, dakle emulator
  `emulator-5554` nije WortWelt testni uređaj. Raniji pokušaji su bili samo
  čitalni (`getprop`, lista paketa) i visili bez izlaza; nije instaliran APK,
  pokrenuta aplikacija ni izmenjen Slovolov. WortWelt billing QA mora da sačeka
  namenski WortWelt emulator.
- Ponovljen start izolovanog `WortWelt_QA_PlayStore` AVD-a na portu 5556:
  AVD je pronađen, ali emulator je zaustavljen nakon ponovljenog
  `Access denied` pri stvaranju `C:\Users\49162\.android\emu-last-feature-flags.protobuf.lock`.
  Nisu menjana OS podešavanja niti prava pristupa i nije pokušano pomeranje ili
  brisanje zaključavanja. Emulator proces je završio; nije instaliran APK ni
  obavljena billing transakcija.
- Sledeći pokušaj je pravilno usmerio `ANDROID_EMULATOR_HOME` u izolovani
  `.qa-android-avd-codex` direktorijum i time uklonio pokušaj pisanja u
  korisnički `.android`. Emulator sada eksplicitno prijavljuje da x86_64
  emulacija zahteva hardversku akceleraciju, ali ne može da je aktivira;
  istovremeno prijavljuje nedostupnu sistemsku DNS listu. Proces se završio
  kod akceleracije pre boot-a. Nisam menjao Hyper-V/WHPX/DNS Windows postavke.
  Store checkout test je zato i dalje neizvodljiv na ovom hostu.

- Kontrolna provera cilja 2026-12-06: na grani
  `codex/wortwelt-render-release-20261206` nema neplaniranih izmena osim tri
  postojeća korisnička Gradle/AVD cache direktorijuma. Ponovljeno
  `npm test -- --run` prolazi (14 fajlova / 105 testova), `npm run build`
  prolazi (TypeScript + Vite/PWA), a `git diff --check` prolazi.
- Trenutna Metricool provera `metricool_getbrandsettings` potvrđuje da nijedna
  društvena mreža nije povezana za izabrani brend `8418663`; nije objavljen
  nijedan post. Za SEO/GSC live proveru web alat nije mogao da otvori Render
  URL-ove, pa je poslednje poznato stanje iz prethodnog snapshot-a, ne nova
  potvrda live dostupnosti.
- Ponovljeni `adb devices -l` nije vratio rezultat i zaustavljen je kao naš
  sopstveni viseći proces. Read-only CUA inventar potom je našao pokrenut
  emulator `Slovolov_QA_Pixel_7_Clean_20261206:5554`; to nije WortWelt uređaj
  i nije korišćen. Android Studio nije pokrenut; nema WortWelt checkout dokaza.
  Apple StoreKit takođe nema novu sandbox/TestFlight transakciju.
- Render produkciono podešavanje nije menjano: eksplicitni odgovor na pitanje
  o prebacivanju praćene grane i deploy-u nove WortWelt web verzije još nije
  stigao. To je nezavisno od lokalnog/testnog build dokaza.
- Dijagnostika Android AAB putanje: lokalno postoji ignorisani
  `.github/workflows/store-aab.yml`, ali `.github/` je isključen iz Git-a.
  Fajl koristi Slovolov-nazvane upload tajne i Slovolov naziv artefakta, ne
  priprema `android/keystore.properties` koji Gradle release očekuje, pa ne
  dokazuje da postoji upotrebljiva WortWelt AAB putanja. Fajl je vraćen u
  zatečeno stanje i nije dodat u repozitorijum; distribucija ostaje po
  dogovorenom Android Studio toku. Nisu korišćene ni prikazane tajne.
- Provere za prateći kod: privremeni test je dokazao lokalni workflow problem,
  ali je uklonjen jer bi u čistom klonu test zavisio od ignorisanog fajla.
  Puna `npm test -- --run` prolazi (14 fajlova / 105 testova),
  `npm run build` i `git diff --check` prolaze. Potpisani AAB i Play upload
  nisu pokrenuti; uređajski billing ostaje nepotvrđen.
- Ponovljeno direktno Play Console očitavanje pretplate 2026-12-06: proizvod
  `de.wortwelt.app.premium.monthly`, mesečni `premium-monthly` i ponuda
  `trial-7d` su aktivni; Nemačka je 3,99 EUR, osnovni paket i proba su u
  173/173 zemalja/regija, a proba traje 7 dana i cilja nove kupce pretplate.
  Ovo potvrđuje prodavničku konfiguraciju, ne uspešan checkout ili korišćenu
  probu. App Store Connect provera je preusmerena na `authResult=FAILED`, pa
  ovog puta nije potvrđen svež Apple status; ni za jednu prodavnicu nema nove
  sandbox transakcije.
- Javni store crawl 2026-12-06: Google Play URL se prikazao u `United States
  (English)` storefront-u sa nazivom `WortWelt`, oznakom `1+`, poslednjim
  ažuriranjem 25.10.2026. i potpunim engleskim opisom koji još obećava
  „local speaking exercise“. Pokušaj eksplicitnog `hl=de&gl=DE` storefront-a
  nije bio dostupan alatu, zato nema tvrdnje da je DE listing identičan.
  Nemački Play draft već uklanja nepostojeću govornu vežbu.
- Apple javni DE listing potvrđuje verziju 1.2 od 25.10.2026, jezik
  `EN Englisch`, nemački opis sa 7 dana probe / 3,99 EUR i prikazanim
  privacy/EULA URL-ovima; to ostaje lokalizacioni ASO problem, ne nova prijava.
  Izvori: https://play.google.com/store/apps/details?id=de.wortwelt.app i
  https://apps.apple.com/de/app/wortwelt/id6799439071.
- Verifikacija ovog pregleda: `npm test` — 14 fajlova, 105 testova prošlo;
  `npm run build` — TypeScript i Vite/PWA build prošli; `git diff --check` —
  bez grešaka. Samo lokalna dokumentacija je promenjena, ne store listingi.
- Android QA proba: `adb devices -l` vidi samo generički `emulator-5554`
  (`sdk_gphone64_x86_64`), bez oznake WortWelt uređaja. Sledeći pokušaj
  `pm list packages` / `resolve-activity` nije vratio rezultat i morao je biti
  prekinut; zato nema dokaza o instaliranom WortWelt buildu ili checkout-u.
- Sveže read-only Play Console očitavanje: pretplatni proizvod
  `de.wortwelt.app.premium.monthly`, paket `premium-monthly` i ponuda `trial-7d`
  su Aktivno; ponuda je besplatnih 7 dana za novog korisnika ove pretplate i
  dostupna u 173/173 regiona. Nemačka cena je 3,99 EUR mesečno. To dokazuje
  konfiguraciju, ne Play Billing checkout ili aktivnog pretplatnika.
- Produkcioni kanal i dalje prikazuje `WortWelt 1.3 – Visuelles Abenteuer`,
  `versionCode 6`, 3 regiona i 2 instalacije. Nema objavljenog 1.4 / code 7
  dokaza na kanalu; ove brojke su konzolni prikaz, ne broj jedinstvenih ljudi.
- CUA inventar potvrdio je da je pokrenuti `Slovolov_QA_Pixel_7_Clean_20261206`
  emulator za Slovolov, pa nije korišćen za WortWelt test. App Store Connect je
  preusmerio na `authResult=FAILED`; Apple pretplata i sandbox transakcija nisu
  sveže proverene.
- Read-only prikaz zemalja na Google Play produkcionom kanalu pokazuje samo
  Austriju, Nemačku i Švajcarsku (3 ciljana tržišta), dok sam proizvod
  pretplate ima dostupnost u 173 regiona. Ova razlika je ograničenje dosega;
  dostupnost aplikacije nije menjana.
- Native pretplatni kod je dodatno pokriven testovima za Android platformu,
  probnu ponudu, App Store platformu, restore i otkazivanje. `npm test` prolazi
  sa 14 fajlova / 109 testova; `npm run build` prolazi. Pokrenut je i
  `npm run cap:sync:stores`, koji je uspešno izgradio i sinhronizovao
  Android/iOS native assets i pronašao `cordova-plugin-purchase@13.18.0`.
  Provera generisanih
  bundle-ova nalazi product ID u oba paketa; Android/iOS putanja je kompajlirana
  kao `isNativePlatform() && true`, dok običan web build ima `&& false`.
  Ovo je dokaz native pakovanja i koda, ne StoreKit/Play Billing transakcije.
- Ponovna read-only provera Render Dashboard-a potvrđuje da javni Static Site
  `srv-d9rh4pdbedkc73bo8t30` i dalje prati granu
  `codex/autonomous-stabilization/wortwelt-subscription-links-20260913`, sa
  poslednjim uspešno deploy-ovanim commitom `b1876c20a971779db2a9e28b7d862f4194ef0d62`.
  Testirana lokalna grana je `codex/wortwelt-render-release-20261206`, commit
  `2f0d5f5`; dakle lokalni build/test dokazi nisu automatski u javnoj aplikaciji.
  Render podešavanja i produkcija nisu menjani. Promena grane/deploy čeka
  vlasničku potvrdu u trenutku izvršenja.
- Cilj rasta 10.000 korisnika i 500 aktivnih plaćenih pretplata ostaje aktivan,
  ali nije ostvaren niti se može proglasiti blizu ostvarenja na osnovu
  raspoloživih podataka. Najnoviji snapshot ostaje: javni Play prag `1+`, Apple
  17 first-time downloads u prethodnom 90-dnevnom prozoru, a aktivni platioci
  nepoznati / `Not Enough Data`. Ovi pokazatelji imaju različite definicije i
  periode i ne sabiraju se u broj korisnika.
- Blokatori koji zahtevaju vlasnički nalog/uređaj: StoreKit sandbox/TestFlight
  kupovina i restore; Play Billing checkout na namenskom WortWelt Play testnom
  uređaju; Google Play produkciona raspoloživost aplikacije je još samo
  AT/DE/CH; Apple Connect vraća login `authResult=FAILED`; Metricool nema
  povezan WortWelt roditeljski kanal, a Search Console nema potvrđen pristup.
  Nisu objavljene društvene objave, nisu proširene zemlje aplikacije i nisu
  menjani metapodaci prodavnica.
- Organski outreach istraživanje: zvanični Internet-ABC materijali potvrđuju
  aktivnu „Software und Apps zum Lernen“ bazu sa procenama obrazovne vrednosti,
  motivacije i upotrebljivosti; kontakt uredništva je redaktion@internet-abc.de.
  Nisu nađeni aktuelni kriterijumi za prijavu predloga ni cena, zato je u
  `docs/codex/ORGANIC_OUTREACH_2026-12-06.md` dodat samo neobavezujući nacrt
  upita i jasno označeno da nije poslat. DJI baza „Apps für Kinder“ izričito je
  ugašena i ne ažurira se od 2019; taj kanal je isključen. Izvori:
  https://www.internet-abc.de/eltern/software-und-apps-zum-lernen/,
  https://www.internet-abc.de/eltern/tipps-spielelernapps/software-zum-lernen/lernsoftware-tipps-kriterien/,
  https://www.dji.de/ueber-uns/projekte/projekte/apps-fuer-kinder-angebote-und-trendanalysen/datenbank-apps-fuer-kinder/projekt-apps-fuer-kinder-trendanalysen.html.
- Ponovljena Metricool `getBrandSettings` read-only provera vraća da nijedna
  društvena mreža nije povezana za WortWelt brand `8418663`; nije zakazana niti
  poslata objava. GitHub API za commit `506ddda` ne prikazuje status checks niti
  Actions push run. Direktni `git ls-remote` u ovoj sesiji nije uspeo zbog DNS
  greške `Could not resolve host: github.com`; prethodni push `506ddda` je
  uspeo i remote ga je prihvatio.
- Posle ove istraživačke dopune ponovljeni `npm test -- --run` prolazi sa
  14 fajlova / 109 testova, `npm run build` prolazi (TypeScript + Vite/PWA),
  a `git diff --check` prolazi nakon uklanjanja jednog markdown trailing-space.
- 2026-12-06 — nova read-only provera Play Console-a, nalog Ivica Trajkov:
  pretplata `de.wortwelt.app.premium.monthly` i paket `premium-monthly` su
  aktivni, mesečno se automatski obnavljaju i imaju dostupnost 173/173 regiona.
  Za Nemačku je prikazana cena 3,99 EUR mesečno. Ponuda `trial-7d` je aktivna,
  dostupna u 173/173 regiona, namenjena korisnicima koji nikada nisu imali ovu
  pretplatu i sadrži 7 dana besplatnog probnog perioda. To potvrđuje Play
  konfiguraciju; ne potvrđuje da je checkout uspeo niti da postoje aktivni
  pretplatnici.
- Ista provera za Apple App Store Connect preusmerava na login sa
  `authResult=FAILED`, pa trenutni status Apple pretplate/transakcije nije
  dostupan. Nije pokušavana prijava, promena ili slanje u prodavnici.
- Lokalna ponovljena verifikacija: `npm test -- --run` — 14 test fajlova,
  109 testova prošlo; `npm run build` — TypeScript, Vite i PWA service worker
  uspešno izgrađeni; `git diff --check` — bez grešaka.
- Android stvarni checkout i dalje nije testiran: namenski emulator nije
  mogao da uspostavi zaseban ADB daemon na portu 5038 (`could not read ok from
  ADB Server`). Postojeći `emulator-5554` je Slovolov QA i nije korišćen.
  Nema dokaza o stvarnoj Android transakciji, StoreKit sandbox kupovini,
  uspešnom restore-u, niti broju aktivnih platiša.
- Organski rast ostaje bez povezane WortWelt društvene mreže u Metricool,
  Search Console dokaza i kanalskih referral/konverzionih metrika. Nijedna
  objava ili kontakt nije poslat; nije moguće pripisati instalacije organskim
  kanalima. Ciljevi od 10.000 korisnika i 500 aktivnih pretplata nisu ostvareni.
- Dodata je operativna, privacy-first mapa organskog rasta u
  `docs/codex/WORTWELT_ORGANIC_GROWTH_PLAN.md`: definiše korisnike kao
  aproksimaciju prve instalacije dok vlasnik ne precizira cilj, odvaja plaćene
  pretplate od proba, predlaže SEO/store-listing/referral eksperimente i
  beleži izvore zvaničnih Apple/Google/Search Central preporuka. To je plan,
  ne izvršena kampanja; nema slanja poruka ni objava.
- Javni Apple DE listing read-only pregled pokazuje nemački opis, ali u polju
  „Sprachen“ navodi samo engleski i nema dovoljan broj ocena za prikaz
  pregleda. Lokalni iOS `Info.plist` već navodi `de` u
  `CFBundleDevelopmentRegion` i `CFBundleLocalizations`; verovatno relevantniji
  sledeći korak je potvrda/nedostajuća nemačka App Store Connect lokalizacija,
  a ne nasumična izmena runtime koda. ASC login u ovoj sesiji vraća
  `authResult=FAILED`, pa ništa nije menjano.
- 2026-12-06 — Play Console Statistics, poslednjih 28 dana (8. novembar–5.
  decembar): „Publika koja je instalirala” je 1 uređaj većinu dana i 2 uređaja
  4. decembra; segment Nemačke je 100% prikazane publike. Ovo je dnevna
  installed-audience metrika, ne zbir osoba/preuzimanja. „Posetioci
  (instaliranja)” i „Klikovi jedinstvenih korisnika za instaliranje” imaju po
  jedan prikazani događaj 25. novembra, crtice ostalih dana. Uzorak ne podržava
  pouzdanu procenu conversion rate-a.
- Isti dashboard prikazuje prosečnu ocenu `null`. U prikazanim danima metrika
  „Broj kupaca mesečno” nije imala podatkovne vrednosti; to nije dokaz da nikad
  nije bilo transakcija niti pouzdan broj aktivnih pretplata. Poseban izveštaj
  aktivnih pretplatnika i StoreKit izveštaj ostaju potrebni.
- Nakon dokumentovanja baseline-a: `npm test -- --run` prolazi (14 fajlova,
  109 testova), `git diff --check` prolazi. Samo lokalna dokumentacija je
  izmenjena; nije promenjen listing, release ili nalog prodavnice.

## 2026-12-06 — Play izvor akvizicije bez dovoljnog uzorka

- Ponovljena read-only provera Play Console-a u Growth Overview: poslednjih
  28 dana prikazano je 12 pregleda na uređaju, promena `-48%`; device
  acquisitions, first-open devices, monthly active devices i 7-day retention
  su nedostupni. Konzola prikazuje istraživački zbir `+1` user acquisition
  tokom poslednjih 90 dana.
- Otvoren je izveštaj Store Analysis. Sam UI navodi da su detalji o izvorima
  akvizicije sada u Growth Overview; tamo nema dostupne podele izvora za ovaj
  obim podataka. Statistics metrika `User acquisition` takođe prikazuje
  `Data unavailable` u raspoloživom periodu. Zato se jedina prijavljena
  akvizicija ne može pripisati Play Search-u, browse-u ili spoljnem linku.
- Store listing prikazuje 100% conversion bez dostupnog imenitelja; ne koristiti
  ga kao dokazanu stopu. Prioritet je relevantan rast listing poseta i merenje
  izvora, a ne optimizacija na osnovu jedne instalacije.
- Samo je dokumentacija promenjena; nije bilo objava, kontakata niti promena u
  Play/App Store nalogu.
- Verifikacija dokumentacionog checkpoint-a: `npm test -- --run` — 14 fajlova,
  109 testova prošlo; `git diff --check` — bez grešaka.

## 2026-12-06 — javni store listing ASO nalaz

- Apple App Store Germany javna stranica (očitana danas) prikazuje naziv
  `WortWelt`, nemački opis, ali samo engleski jezik, bez dovoljnog broja
  ocena; cena Premium-a je 3,99 €/mesec, sa 7-dnevnom probom.
- Google Play javna US/English stranica prikazuje prag `1+ Downloads`, dve
  snimke ekrana i tvrdnju o govornoj vežbi posle roditeljskog odobrenja. Lokalni
  kod nema mikrofon/govornu vežbu; nemački store tekst to eksplicitno potvrđuje.
  US/English rezultat ne dokazuje šta vidi korisnik nemačkog storefront-a.
- Pripremljena je samo lokalna ASO hipoteza u
  `docs/codex/WORTWELT_ORGANIC_GROWTH_PLAN.md`: Apple naziv/podnaslov/keywords
  24/30, 27/30 i 80/100 znakova; Play nemački kratki opis 73/80. Ništa nije
  uneto u App Store Connect ili Play Console.
- Tri ciljana javna pretraživanja `site:wortwelt.onrender.com` nisu vratila
  rezultat; to nije dokaz neindeksiranosti. Potrebni su vlasnički Search
  Console podaci za pouzdan odgovor.
- Izvori provereni: Apple javni listing, Google Play javni listing i zvanična
  Apple/Google dokumentacija o metapodacima. Samo lokalna dokumentacija je
  izmenjena; nije promenjen listing niti poslat marketinški kontakt.
- Provere posle lokalnog dokumentovanja: `npm test -- --run` — 14 fajlova,
  109 testova prolazi; `npm run build` — TypeScript/Vite/PWA build prolazi;
  `git diff --check` — bez grešaka.

## 2026-12-06 — konsolidovan ASO nacrt

- Uklonjena je konkurentska druga varijanta naslova: `WORTWELT_ORGANIC_GROWTH_PLAN.md`
  sada upućuje na isti kandidat kao `STORE_LISTING_DRAFT.md`, `WortWelt: Deutsch
  für Kinder`, sa podnaslovom `Buchstaben & Geschichten`.
- Ponovo izmereno: naziv 28/30 znakova, podnaslov 24/30, Apple keyword niz 78
  znakova / 80 UTF-8 bajtova (limit 100), Google Play primarni kratki opis
  70/80; alternativni tekst 73/80. Lokalni nacrt nije poslat niti upisan u
  konzole.
- `git diff --check` prolazi. Izmene su dokumentacione; prethodni test/build
  rezultat ostaje 14 fajlova / 109 testova i uspešan TypeScript/Vite/PWA build.

## 2026-12-06 — engleski Play fallback nacrt

- `store-listing/google-play` sadrži nemačku i srpsku lokalizaciju, ali ne i
  engleski fallback. Dodan je jasno označen, nepredat US/English nacrt u
  `docs/codex/STORE_LISTING_DRAFT.md`, sa nemačkim jezikom proizvoda vidljivim
  već u naslovu/opisu i bez nepostojeće govorne vežbe/mikrofona.
- Izmereno: naziv 25/30, kratak opis 73/80, dugačak opis 741/4.000 znakova.
  Provereni su lokalni workflow-i; nijedan ne sinhronizuje listing direktno sa
  konzolom. Nije izvršena Store Console izmena.
- Provera dokumenta: `git diff --check` — bez grešaka. Nije bilo izmena koda;
  testovi i build nisu ponavljani u ovom dokumentacionom koraku.

## 2026-12-06 — statička revizija naplate i pokušaj uređajskog QA

- Lokalna revizija `src/services/subscriptions.ts`, `subscriptions.test.ts` i
  `cordova-plugin-purchase` 13.18 potvrđuje isti ID proizvoda
  `de.wortwelt.app.premium.monthly`, odvojeno usmeravanje na Google Play / Apple
  App Store, učitavanje cene i ponude iz prodavnice, Google izbor probne ponude,
  čekanje vlasništva, `restorePurchases()` i završavanje transakcije.
- Native bridge je prisutan u lokalnom projektu: Android registruje
  `cc.fovea.PurchasePlugin` i zavisi od Google BillingClient 9.0.0; iOS
  `config.xml` registruje Cordova `InAppPurchase`, a `cordova-plugin-purchase`
  npm paket nosi iOS implementaciju. Codemagic workflow izvršava `cap:sync` i
  `pod install` pre Xcode build-a. Ovo potvrđuje izvorni build wiring, ne
  sadržaj već objavljenog binary-ja niti uspeh prodavničkog checkout-a.
- Android native kompilacija `:app:compileDebugJavaWithJavac --offline
  --no-daemon` prolazi, uključujući Cordova billing plugin. Pun
  `:app:assembleDebug` staje na `:app:packageDebug` jer postojeći
  `android/app/build/outputs/apk/debug/app-debug.apk` nije zapisiv; postojeći
  artefakt nije menjan niti brisan. Debug APK i emulator-checkout zato nisu
  proizvedeni/pokrenuti ovim korakom.
- Testovi gateway-a koriste simuliranu prodavnicu; prolaz testa nije dokaz
  stvarne naplate. Aplikacija ne konfiguriše `store.validator`. U toj
  konfiguraciji SDK koristi lokalne račune transakcija i kompatibilni dummy
  odgovor za verifikaciju; `store.owned()` zatim proverava lokalni račun, a ne
  serverski potvrđen receipt. To ne dokazuje da native checkout ne radi, ali
  ne daje nezavisnu serversku potvrdu niti omogućava autoritativno objedinjeno
  stanje pretplate među uređajima.
- Play Console snapshot od 6. decembra beleži produkcioni release 1.3 /
  `versionCode 6`, dok je lokalni billing-enabled kandidat 1.4 /
  `versionCode 7` i nije uploadovan. To je najverovatniji razlog što instalirana
  Play verzija nema novi kupovni tok, ali bez poređenja potpisa/hash-a live AAB-a
  ne proglašavati ga dokazanim uzrokom. Prvo poslati code 7 u zatvoreni test,
  kupovinu proveriti Play license tester-om, pa tek zatim razmatrati produkciju.
- Konzola potvrđuje konfiguraciju Google ponude (3,99 €/mesec, 7 dana probe,
  173 regiona); nije pronađen dokaz uspešne realne sandbox transakcije, Apple
  kupovine, otkazivanja/isteka, povraćaja ili restore-a. Apple prijava vraća
  `authResult=FAILED`, pa ASC status nije moguće proveriti.
- Android QA: read-only `adb devices -l` iz odobrenog konteksta izlistao je
  `emulator-5554` generičkog identiteta. Lokalno postoji i odvojeni `Pixel_7`
  AVD, ali njegovo pokretanje pada na Windows `Access denied` za
  `C:\Users\49162\.android\emu-last-feature-flags.protobuf.lock` (error 5).
  Nije pristupljeno shell-u neidentifikovanog uređaja, nije brisan lock niti
  resetovan AVD, i nije obavljena kupovina. Potrebno je rešiti dozvolu za
  `Pixel_7` ili vlasniku da ga pokrene iz Android Studio-a.
- Verifikacija lokalnog koda: `npm test -- --run` — 14 fajlova / 109 testova
  prolazi; `npm run build` — TypeScript, Vite i PWA build prolaze;
  `git diff --check` — bez grešaka. Nisu menjani store nalozi, objave,
  produkcioni kod ni Slovolov.
- Organski cilj ostaje neostvaren. Trenutni pouzdan Play baseline u ovom
  periodu je 12 pregleda stranice u poslednjih 28 dana i samo jedna
  neatribuirana akvizicija u 90 dana; aktivne pretplate nisu dostupne u
  prikazanom izveštaju. Nema dozvoljenog kanala za slanje objava/kontakata niti
  povezanog Search Console izveštaja, pa nema dokaza o rastu ka 10.000 korisnika
  i 500 aktivnih pretplata.
- Organski build guard: dodati su `scripts/verify-organic-build.mjs` i
  `src/organicBuild.test.ts`; `npm run build` sada zaustavlja build ako sitemap
  ne odgovara HTML rutama u `dist` ili `robots.txt` ne pokazuje na javni
  sitemap. `npm test -- --run` prolazi (15 fajlova / 112 testova), a
  `npm run build` prijavljuje `Organic build check passed (8 sitemap URLs)`;
  provereni su i `robots.txt`, sitemap i sve guide stranice u artefaktu.
  Ovo štiti SEO materijale od slučajnog izostavljanja u deploy paketu; nije
  Render deploy, indeksacija niti dokaz organskog saobraćaja.
- Read-only Metricool provera u trenutno izabranom brand kontekstu vraća da
  nijedna društvena mreža nije povezana; identitet tog brenda nije bio potvrđen
  kao WortWelt, pa se nalaz ne pripisuje proizvodu. Nijedna objava nije
  zakazana niti poslata. Za stvarnu organsku distribuciju potreban je vlasnikov
  pristup/povezivanje zvaničnog WortWelt kanala ili vlasničko odobrenje za drugi
  dozvoljeni kanal.

## 2026-12-06 — deljenje besplatnih roditeljskih vodiča

- Dodato je dugme za deljenje na šest besplatnih vodiča: nemačka abeceda, prve
  reči, pisanje slova, priče, kartice za štampu i sedmodnevni plan za porodice.
  Koristi Web Share API, a gde nije dostupan kopira kanonski URL u clipboard.
- Tok ne šalje događaje analitici, ne dodaje kolačiće i ne traži nalog. Dugme se
  prikaže samo kada browser podržava deljenje ili clipboard.
- Regresioni test je prvo pao jer je nedostajala zajednička skripta; posle
  implementacije `npm test -- --run src/organicMetadata.test.ts` prolazi (20/20).
  Izolovani runtime testovi pokrivaju sistemsko deljenje, clipboard fallback i
  odsustvo podrške browsera (3/3). `npm test -- --run` prolazi (16 fajlova /
  117 testova).
- Organski build guard sada zahteva `share.js` i `share.css` u `dist`, uz sve
  sitemap stranice. Test koji simulira nedostajući JS prvo je pao; posle izmene
  `scripts/verify-organic-build.mjs` prolazi. `npm run build` prolazi i javlja
  `Organic build check passed (8 sitemap URLs)`; generisani artefakt uključuje
  oba share resursa. `git diff --check` prolazi (samo očekivana LF/CRLF
  upozorenja).
- Ovo je spremno za objavu, ali samo lokalno na ovoj Codex grani; nije
  potvrđen Render deploy, indeksacija ni organski rast. Ne pripisivati buduće
  korisnike ovom zahvatu bez merenja i poređenja izvora.

## 2026-12-07 — pretplata: stvarni Android QA i zaštita od beskonačnog čekanja

- Izolovani ADB server na portu 5038 vidi `127.0.0.1:5559` kao Pixel AVD.
  Pokrenut je samo `Pixel_7` WortWelt AVD; zasebni `Slovolov_QA_Pixel_7_Clean_20261206`
  postojao je već u pozadini i nije mu slat nijedan ADB zahtev.
- Na Pixel_7 je bez deinstalacije nadograđen lokalni debug APK na 1.4 /
  `versionCode 7` (`installerPackageName=null`). Premium ekran i pravni linkovi
  postoje, ali Play Store se otvara u `UnauthenticatedMainActivity`; bez
  prijavljenog Play test naloga ne može se učitati closed-test listing niti
  obaviti stvarna kupovina. U tom stanju ekran je ostajao na „Bitte warten…“.
- Regresioni test za nerešavajući `initialize()` prvo je pao. U `ParentScreen`
  sada se inicijalizacija, kupovina i vraćanje ograničavaju na 15 sekundi prikaza
  čekanja; korisnik dobija lokalizovanu poruku za prijavu/proveru veze, može da
  ponovo učita ponudu, a privremeni timeout sam po sebi ne menja entitlement.
  Test proverava timeout, retry i dostupnost restore dugmeta.
- Provere: `npm test -- --run src/subscriptionDisclosure.test.tsx` — 7/7;
  `npm test -- --run` — 16 fajlova / 118 testova; `npm run build` — TypeScript,
  Vite, PWA i organic build guard prolaze (`8 sitemap URLs`); `git diff --check`
  prolazi uz samo LF/CRLF upozorenja.
- Izmena je pushovana na GitHub granu
  `codex/wortwelt-render-release-20261206` (commit `1cd9cb5`), ali nije
  potvrđen Render deploy niti upload u App Store / Google Play. Nije potvrđen
  sandbox/realni
  Play checkout ni obnovljena transakcija. Apple kupovina takođe nije potvrđena:
  nema pristupa ASC test nalogu/TestFlight-u ni iOS uređaju u ovom QA okruženju;
  ranije zabeležen `authResult=FAILED` ostaje nerešen. Ne tvrditi da naplata radi
  ni na jednoj prodavnici dok vlasnik/test nalog ne prođe kupovinu, restore,
  otkazivanje i isteklu pretplatu.
- Rast ka 10.000 korisnika i 500 aktivnih pretplata nije ostvaren niti izmeren.
  Organski sadržaj i guide sharing ostaju lokalni na grani; nema pristupa
  verifikovanim aktuelnim analytics/store KPI izveštajima i nema objave na
  zvaničnim WortWelt kanalima. Metricool trenutno potvrđuje da nijedna društvena
  mreža nije povezana, pa objave nisu zakazane. Brojeve meriti odvojeno po
  platformi i definisati
  „korisnik“/„aktivna pretplata“ pre poređenja; ne menjati privacy-first
  podešavanja i ne dodavati deci tracking radi rasta.

## 2026-12-07 — javna provera store listinga

- Javni Google Play listing trenutno pokazuje `1+` preuzimanja, dva screenshot-a
  i poslednje ažuriranje 25. oktobra 2026. `1+` nije precizan broj korisnika.
  Isti javni tekst i dalje navodi lokalnu govornu vežbu uz roditeljsku saglasnost,
  iako trenutna aplikacija nema tu funkciju ni mikrofon. To je konkretna
  netačnost koju treba ukloniti iz Play lokalizacija pre sledećeg store izdanja.
- Javni App Store listing pokazuje verziju 1.2, in-app kupovinu WortWelt Premium
  od 3,99 € i nemački opis, ali polje jezika navodi English. Listing navodi
  sedmodnevni probni period, ali ovo ne potvrđuje sandbox/realnu kupovinu,
  aktivnu pretplatu ili restore.
- U `docs/codex/STORE_LISTING_DRAFT.md` ažuriran je datum i zabeleženi su
  provereni storefront podaci i potrebna korekcija opisa. Nije izvršena promena
  metapodataka u Play Console ili App Store Connect.
- Izvori javnih stranica: Google Play
  `https://play.google.com/store/apps/details?id=de.wortwelt.app` i App Store
  `https://apps.apple.com/de/app/wortwelt/id6799439071` (provereno 2026-12-07).
- Provera dokumentacije: `git diff --check`.
- Dodatna javna pretraga naziva vratila je konkurentsku aplikaciju „WortWelt
  Deutsch“ i nije prikazala naš listing među rezultatima. Ovo je samo signal
  moguće zabune brenda; ne predstavlja merenje Play Store pozicije. Zabeležen je
  predlog da se testira naslov `WortWelt: Deutsch für Kinder`, bez promene
  naslova u prodavnici.

## 2026-12-07 — provera konverzionih CTA na organskim stranicama

- Provereno je svih sedam javnih marketinških stranica: početna, nemačka
  abeceda, prve reči, pisanje slova, priče, kartice i sedmodnevni plan.
  Svaka vodi i na Google Play i na App Store; nije pronađena stranica koja
  gubi korisnika jednim platformskim putem.
- `npm test -- --run src/organicMetadata.test.ts` — 20/20 prolazi.
- Read-only Node audit svih sedam HTML ruta — 7/7 ima oba zvanična store URL-a.
- Nije menjan produkcioni sadržaj. Preostali organski problemi su u store
  metapodacima, ne u CTA na lokalnim vodičima; produkcioni deploy nije potvrđen.

## 2026-12-10 — audit pouzdanosti statusa pretplate

- Potvrđen je instalirani `cordova-plugin-purchase@13.18.0`. WortWelt poziva
  `transaction.verify()`, ali `src/services/subscriptions.ts` ne podešava
  `CdvPurchase.store.validator`.
- Sam plugin u ovoj konfiguraciji koristi fallback koji „for backward
  compatibility” smatra lokalni receipt verified i koristi `localReceipts`.
  To nije server provera Apple/Google potpisa, isteka, obnove ni otkazivanja.
  Zato UI status `verified` trenutno dokazuje lokalno potvrđeno vlasništvo prema
  adapteru, ali nije nezavisan dokaz 500 aktivnih plaćenih pretplata.
- `render.yaml` definiše samo Render Static Site bez validacionog API-ja.
  Robusna server-side validacija zahteva novi backend ili odabranog provajdera
  (npr. Iaptic), pripadajuću bezbednu konfiguraciju i proveru privatnosti
  receipt podataka. Ne uvoditi servis, cenu ili produkcionu tajnu bez vlasničke
  odluke.
- Dokaz iz koda/paketa: `npm list cordova-plugin-purchase --depth=0` vraća
  13.18.0; pregled `www/store.js` linije sa `if (!this.controller.validator)`
  potvrđuje fallback; `rg "store.validator" src/services/subscriptions.ts`
  ne nalazi konfiguraciju. Zvanična dokumentacija objašnjava potrebu validatora:
  https://purchase.cordova.fovea.cc/introduction#key-concepts-v13
  i https://purchase.cordova.fovea.cc/setup/setup-appstore#7-recommended-setup-receipt-validation-service.
- Ovaj nalaz ne dokazuje da test-kupovina ne može uspeti; realne Play/Apple
  transakcije i dalje zahtevaju prijavljen store test nalog i moraju se testirati
  na build-u pre zaključka o naplati.

## 2026-12-10 — ponovna kontrola javnih izvora

- Ponovo otvoreni javni Google Play i nemački App Store listingi. Nije uočena
  nova verzija: Google Play ostaje 1+ preuzimanja, update 25.10.2026. i javni
  opis o nepostojećoj govornoj vežbi; App Store ostaje na 1.2, opis na nemačkom,
  jezik `English`, cena 3,99 € i bez dovoljno ocena za pregled.
- Javni storefront ne daje dokaz o broju aktivnih pretplata niti o uspešnim
  naplatama, obnovama i otkazivanjima.
- Metricool je ponovo proverен: nijedna društvena mreža nije povezana. Zbog toga
  nema zakazanih WortWelt organskih objava ni metrike kampanje.
- Izvori provereni 2026-12-10: `https://play.google.com/store/apps/details?id=de.wortwelt.app`,
  `https://apps.apple.com/de/app/wortwelt/id6799439071` i Metricool brand konekcije.

## 2026-12-10 — provera kanala rasta i lokalnih pretplatnih testova

- Metricool `getBrandSettings` ponovo vraća da brend `8418663` nema nijednu
  povezanu društvenu mrežu. Nema podataka za analizu niti mogućnosti zakazivanja.
  Zvanična stranica za povezivanje je
  `https://app.metricool.com/brands/connections?blogId=8418663`; povezivanje mora
  da uradi vlasnik kroz browser, za zvanični WortWelt roditeljski kanal.
- Direktorijum integracija ne vraća direktan Play Console ni App Store Connect
  konektor za čitanje prodaja/pretplatnika. Pronađeni SEO/analytics konektori nisu
  instalirani i nisu povezani, pa ih nisam instalirao niti tražio dodatne scope-ove.
- Lokalni testovi `src/services/subscriptions.test.ts`,
  `src/subscriptionDisclosure.test.tsx`, `src/config/commerce.test.ts`:
  20/20 prolazi. Oni pokrivaju mock-ovane Android/Apple adaptere, ne stvarnu
  prodavničku kupovinu ili obnovu.
- `npm run typecheck` prolazi. `npm run build` prolazi, uključujući organsku
  proveru sa 8 sitemap URL-ova.
- I dalje nema dokaza o stvarnoj sandbox ili produkcionoj naplati, uspešnom
  restore-u, otkazivanju ili obnovi ni za Google Play ni za Apple. Kodni audit
  iznad je odvojeno zabeležio da `CdvPurchase.store.validator` nije podešen;
  za server-side proveru receipt-a i trajno pouzdan entitlement potreban je
  vlasnički izbor implementacije/provajdera i bezbedna konfiguracija.
- Organski sadržaj/SEO vodiči i objavni nacrti postoje, ali bez povezanog
  zvaničnog društvenog kanala i Search Console metrika ne mogu se objaviti niti
  izmeriti organski reach/instalacije iz tih izvora. Ciljevi 10.000/500 ostaju
  aktivni, nisu ostvareni niti trenutno merljivi kao jedinstveni korisnici.

## 2026-12-10 — zaštita Premium statusa pri ponovnom pokretanju

- Reprodukovan je rizik: `readProgress()` je vraćao `premiumAccess` iz
  `localStorage`, a taj boolean direktno otključava biblioteku. Na native uređaju
  to bi privremeno ili trajno verovalo staroj lokalnoj zastavici pre nove provere
  Apple/Google prodavnice.
- Test-first regresija je prvo pala jer entitlement-storage helper nije postojao.
  Dodat je `initialPremiumAccess()`: pri uključenoj native naplati lokalni flag se
  više ne smatra dokazom Premium-a; web prototip bez naplate zadržava postojeće
  lokalno ponašanje. Aplikacija sad inicijalizuje store gateway na pokretanju,
  a roditeljski ekran koristi isti gateway.
- `createSubscriptionManager.initialize()` deli samo istovremenu inicijalizaciju,
  tako da React startup/StrictMode i roditeljski ekran ne pokrenu paralelno duple
  registracije. Naknadne pozive i dalje prosleđuje store-u radi osvežavanja.
- Regresioni testovi za lokalno poverenje i paralelne inicijalizacije dodati su
  u `src/domain/premiumAccess.test.ts`, `src/services/subscriptions.test.ts` i
  Vitest allowlist.
- Provera: prvo test je pao na nedostajućem helper-u (očekivana reprodukcija);
  zatim `npm test` — 17 fajlova / 121 test prošao; `npm run typecheck` prošao;
  `npm run build` i organski guard prošli (8 sitemap URL-ova).
- Ova izmena ne predstavlja serversku receipt validaciju i ne dokazuje stvarnu
  kupovinu/obnovu. Potrebni su test nalozi i živi Android/iOS testovi; za
  server-side validaciju i dalje nedostaje vlasnička odluka o backend-u ili
  provajderu.
- Native priprema: `npm run cap:sync` prošao je product-ID guard i sinhronizovao
  `cordova-plugin-purchase@13.18.0` u Android/iOS omote. Android
  `gradlew assembleDebug --no-daemon --console=plain` uspeo je za 88 taskova;
  kandidat je `android/app/build/outputs/apk/debug/app-debug.apk` (debug, nije
  upload-potpisani release). Gradle je prijavio upozorenje da AGP 8.7.2 nije
  testiran za compileSdk 36, iako je build uspešan.
- Runtime provera nije moguća u ovom okruženju: `adb devices` dvaput je završio
  sa `could not read ok from ADB Server` / `failed to start daemon`, pa nema
  instalacije ni Test Play purchase toka. iOS sync je uspeo, ali prijavio je da
  na Windowsu nisu dostupni CocoaPods ni `xcodebuild`; nema iOS build-a ili
  StoreKit sandbox transakcije.

## 2026-12-10 — ispravka Android store-build workflow-a

- Dodata je test-first regresija za Play AAB workflow: prvo je padala jer je
  artefakt bio pogrešno imenovan za Slovolov, YAML poravnanje artefakta nije
  bilo ispravno, a Gradle signing properties nisu bile pripremljene u CI koraku.
- Workflow je sada izdvojen pod WortWelt nazivom, koristi zasebna imena
  `WORTWELT_*` za signing secrets i formira privremeni Gradle signing fajl na
  GitHub runner-u. Ne čita niti koristi Slovolov signing secrets.
- Test je dodat u Vitest allowlist. Provera: `npm test` — 18 fajlova / 124 testa
  prošla; `npm run typecheck` prošao; `npm run build` i organski guard prošli
  (8 sitemap URL-ova); PyYAML parsiranje workflow-a prošlo; `git diff --check`
  prolazi.
- Potpisani AAB nije napravljen i workflow nije pokrenut: zasebna WortWelt
  signing secrets još nisu potvrđena. Android emulator purchase tok i dalje
  blokira ADB daemon; iOS StoreKit test i dalje zahteva macOS/Xcode i Sandbox
  tester. Ovo nije dokaz da checkout ili obnova rade.
- Bezbednosna napomena vlasniku: tokom dijagnostike je slučajno ispisan sadržaj
  lokalne Android signing konfiguracije u izlaz sesije. Tajne nisu zabeležene u
  repozitorijum niti u ovaj izveštaj; vlasnik treba da zameni/rotira WortWelt
  upload credential pre sledećeg potpisanog store build-a.
- Javni Google Play listing je ponovo potvrdio `1+ Downloads` i zastarelu tvrdnju
  o „local speaking exercise”, koja nije u aktuelnoj aplikaciji. Apple DE listing
  je i dalje verzija 1.2 sa 3,99 € mesečno, 7-dnevnim probnim periodom u opisu
  i pogrešno prikazanim jezikom `EN Englisch`. To su prioriteti za vlasničke
  konzole; nisam menjao javne metapodatke.

## 2026-12-10 — nastavak lokalnog Android billing QA

- Android QA uputstvo je pročitano pre interakcije. ADB običnog procesa opet nije
  mogao da pokrene daemon; odobreni lokalni ADB poziv otkrio je emulator
  `emulator-5554` sa Android 15 i instaliranim Play Store-om.
- Paket `de.wortwelt.app` u emulatoru nije postojao. Postojeći debug APK
  `versionCode 7` / `versionName 1.4` instaliran je bez izmene ili brisanja
  artefakta, a `de.wortwelt.app/.MainActivity` se pokrenula. Očitani su samo
  procesni Capacitor logovi sa lokalnim slikama; oni ne sadrže dokaz o naplati.
- Test-first build pokušao je da generiše sveže debug izdanje nakon
  `npm run cap:sync`; sync je prošao i potvrdio `cordova-plugin-purchase@13.18.0`,
  ali Gradle nije mogao da zameni postojeći `app-debug.apk` (pakovanje prijavilo
  da target nije upisiv). Artefakt je ostavljen netaknut. Privremeni build je
  koristio već postojeći `.gradle-home` cache jer je podrazumevana korisnička
  Gradle putanja odbila pristup.
- Android UI stablo prikazuje samo jedan nepristupačan WebView čvor, pa se
  koordinate roditeljskih kontrola ne mogu bezbedno izvesti iz UI stabla.
  Vlasniku je zatraženo odobrenje da se unese kapija 7 samo za pregled Premium
  ponude, bez pokretanja kupovine; do potvrde se kapija ne zaobilazi.
- Ni Play Billing checkout ni trial/restore/renewal nisu izvršeni. Sledeći
  dokaz zahteva otvaranje roditeljske Premium stranice i test track build sa
  aktivnim test nalogom; finalna naplata se neće potvrđivati bez test naloga.
- Prvi pokušaj izolovanog izlaza `android/app/build-qa` stao je jer Android
  Gradle nije mogao da piše debug keystore u podrazumevanu
  `C:\Users\49162\.android` putanju. Da ne diram tu putanju niti postojeći APK,
  napravljen je zaseban QA-only debug keystore u već postojećem
  `.gradle-home` cache-u i privremeni Gradle init script koji preusmerava debug
  potpisivanje/izlaz. Script je uklonjen po završetku; nijedan release/upload
  ključ nije korišćen.
- Drugi `assembleDebug` pokušaj je uspeo (88 taskova) i napravio
  `android/app/build-qa/outputs/apk/debug/app-debug.apk`, versionCode 7 / 1.4.
  APK je instaliran u emulator i `MainActivity` se pokrenula. Čitanje pakovanog
  JS asset-a potvrdilo je da sadrži `de.wortwelt.app.premium.monthly` i native
  commerce guard `isNativePlatform()&&!0` (Vite commerce flag uključен).
- Ovo je dokaz za lokalno upakovan product ID i build flag, ne za dostupnost
  proizvoda u Play test nalogu niti za checkout/trial/restore/renewal.

## 2026-12-10 — trenutna javna prodavnica i organska indeksacija

- Javni Google Play crawl u izabranom US-English storefront-u i dalje prikazuje
  `1+ Downloads`, update 25.10.2026. i tvrdnju „A local speaking exercise is
  only available after parental approval”, iako aplikacija ne koristi mikrofon.
- Javni Apple DE crawl prikazuje verziju 1.2 (25. oktobar), IAP 3,99 €, 7-dnevnu
  probu u opisu, ali lokalizaciju jezika `EN Englisch`. To su podaci listinga,
  ne dokaz checkout-a, instalacija ili aktivnih pretplata.
- Javni Google upiti za `site:wortwelt.onrender.com/deutsch-lernen` i
  `site:wortwelt.onrender.com/deutsches-alphabet` trenutno ne vraćaju rezultate.
  Search Console property i dalje nije verifikovan; ne mogu zaključiti da li su
  stranice indeksirane niti koliko organskih impresija/klikova dobijaju.
- Podrška i privacy stranice su javno dostupne preko linkova Google Play listinga
  i potvrđuju da aplikacija ne traži mikrofon. Store listing korekcije i Search
  Console verifikacija zahtevaju vlasnički nalog/konzolu; nisu menjane.
- Izvori: https://play.google.com/store/apps/details?id=de.wortwelt.app,
  https://apps.apple.com/de/app/wortwelt/id6799439071,
  https://wortwelt.onrender.com/support i
  https://wortwelt.onrender.com/privacy/ (pregled 2026-12-10).
- GitHub branch `codex/wortwelt-render-release-20261206` je ažuriran do commit-a
  `058cc8e`. GitHub connector ne vidi workflow run-ove (`event=push`) niti
  combined status checks za commit. `codemagic.yaml` filtrira iOS workflow na
  drugu granu `codex/autonomous-stabilization/wortwelt-subscription-links-20260913`,
  pa ovaj push nije proizveo iOS build. Nema ni Render konektora kojim bih
  potvrdio automatsku javnu objavu ove grane; javni listing i dalje prikazuje
  staru verziju. Ne menjati Codemagic/ASC/Play konfiguraciju bez narednog
  potvrđenog koraka vlasnika.

## 2026-12-10 — Store listing tačnost i organski rast

- Javno provereni listingi: Google Play prikazuje `1+ Downloads` i netačnu
  en-US tvrdnju o „local speaking exercise”; Apple DE prikazuje `EN Englisch`
  za nemačku aplikaciju. Ovo nisu metrike aktivnih korisnika niti kupovina.
- Napravljeni su lokalni predlozi `store-listing/google-play/en-US/` sa naslovom,
  kratkim/punim opisom i novostima. Opis uklanja lažnu govornu vežbu, objašnjava
  da nema WortWelt naloga/mikrofona/tracking-a i upućuje da Play prikazuje cenu,
  probu i obnovu pre kupovine. Nije unet u Play Console niti javno objavljen.
- Test-first: novi listing test je prvo pao zbog nepostojećeg en-US kompleta;
  posle dodavanja sva 4 fajla relevantan test prolazi (7/7), a ceo test paket
  prolazi (18 fajlova, 125 testova). `npm run typecheck` i `npm run build`
  prolaze; build verifikator potvrđuje 8 sitemap URL-ova.
- Metricool brand `8418663` je ponovo proveren i nema povezanu društvenu mrežu;
  zato nijedna organska objava nije zakazana niti objavljena. Potreban je
  vlasnik da poveže zvanični roditeljski kanal preko
  https://app.metricool.com/brands/connections?blogId=8418663.
- Pretplate ostaju nepotvrđene u stvarnom store toku: Android lokalni APK
  pokreće se i sadrži SKU, ali Play proizvod/trial/restore nisu testirani;
  Apple sandbox kupovina/restore/obnova takođe nisu testirani. Stvarne aktivne
  pretplate i korisnici ostaju nepoznati.
- Izmene listinga su priprema; nisu menjani konzolni listingi, objave,
  Store kanali ni tuđi nalozi.

## 2026-12-10 — native billing race

- Pregled instaliranog `cordova-plugin-purchase@13.18.0` pokazao je da je
  `store.initialize()` odvojen od jednokratnog `receiptsReady` događaja koji
  javlja da su lokalni računi prodavnice učitani. Stari kod je pozivao
  `store.owned()` pre čekanja na taj događaj; regresioni test je to reprodukovao
  (owned pozvan prerano).
- Native gateway sada registruje `receiptsReady` pre init-a i čeka do 10 sekundi
  pre nego što izračuna postojeće Premium vlasništvo. Ako prodavnica ne javi
  spremnost, ponuda ostaje nedostupna uz poruku za ponovni pokušaj — Premium se
  ne otključava na osnovu nepotpunog stanja. Kasniji retry može uhvatiti isti
  readiness signal.
- Provera posle ispravke: pretplatni test 15/15; ceo paket 18 fajlova / 126
  testova; `npm run typecheck`; `npm run build`; organski build verifikator 8/8
  URL-ova — sve prolazi.
- Ovo je statički i testni dokaz race ispravke, ne dokaz transakcije u stvarnom
  Play Store-u ili Apple sandbox-u. Release binary mora da sadrži ovu izmenu;
  Play license tester i TestFlight test su i dalje potrebni. Plugin radi bez
  server validator-a i oslanja se na lokalne račune, što plugin dokumentacija
  označava kao ograničeno u test okruženjima; nije uveden third-party receipt
  servis ni slanje podataka.

## 2026-12-10 — provera prodavnica i rast

- Ponovljena provera javnih listinga: Google Play prikazuje `1+ Downloads`,
  update 25.10.2026. i zastarelu tvrdnju o govornoj vežbi; Apple DE prikazuje
  verziju 1.2, IAP 3,99 €, 7-dnevnu probu u opisu, ali jezik listinga je
  `English`. Javna strana ne dokazuje kupovinu, aktivne korisnike ni pretplate.
- Metricool `getBrandSettings` vraća da nijedna društvena mreža nije povezana;
  zato objave nisu zakazane niti objavljene. Povezivanje zvaničnog naloga traži
  vlasničku radnju: https://app.metricool.com/brands/connections?blogId=8418663.
- `adb devices -l` nije vratio rezultat u roku čekanja i prekinut je; Android
  emulator/UI naplata nisu potvrđeni u ovoj proveri. Nije izvršena kupovina,
  restore ili roditeljski PIN.
- `npm test -- --reporter=dot`: 18 fajlova / 126 testova prolazi;
  `npm run typecheck` prolazi; `npm run build` prolazi, uključujući organski
  build check sa 8 sitemap URL-ova.
- Napravljena je neobjavljena 30-dnevna strategija i šest nemačkih nacrta u
  `docs/codex/ORGANIC_GROWTH_PLAN.md`. To je priprema, ne pokrenuta kampanja.
  Cilj od 10.000 korisnika / 500 pretplatnika i dalje nema pouzdano početno
  merenje; Play oznaka `1+` nije stvarna baza za poređenje.

## 2026-12-10 — proverena release prepreka za billing

- Apple javni listing prikazuje 1.2, a Xcode projekat je podešen na
  `MARKETING_VERSION=1.2` i `CURRENT_PROJECT_VERSION=7`. Kodna ispravka billing
  race-a je u commit-u `5ce139d` od 10. decembra, posle poslednjeg javnog Apple
  listinga 1.2 od 25. oktobra; nema dokaza da je ispravka u javnom iOS buildu.
- Android Play javni listing je poslednji put ažuriran 25. oktobra, pre billing
  race ispravke. Lokalni projekat ima `versionCode 7` / `versionName 1.4`, ali
  to samo po sebi nije upload niti Play release.
- GitHub AAB workflow je samo `workflow_dispatch` i zahteva četiri
  `WORTWELT_UPLOAD_*` secrets; vrednosti nisu čitane. Nije nađen dispatch alat
  u dostupnim GitHub konektorima. Codemagic iOS workflow prati drugu,
  istorijsku granu (`codex/autonomous-stabilization/wortwelt-subscription-links-20260913`),
  dok promena `5ce139d` nema GitHub `push` workflow run. Codemagic upload ne
  submituje automatski u javni App Store (`submit_to_app_store: false`).
- Android QA AVD `WortWelt_QA_PlayStore` je lokalno definisan, ali
  `emulator -accel-check` prijavljuje da hardverska akceleracija nije dostupna;
  konfiguracija takođe kaže `PlayStore.enabled=no`. Zato ovaj AVD ne može da
  dokaže Play Billing. Nije menjan Windows feature, Android nalog ni AVD.
- Zaključak: testovi potvrđuju lokalnu logiku, ali nijedna stvarna prodavnica
  još nije testirana sa aktuelnim binary-jem. Sledeći stvarni dokaz traži novi
  potpisani i objavljeni test build, funkcionalan Play Store AVD/uređaj sa
  licenciranim testerom i Apple Sandbox/TestFlight testerom.

## 2026-12-10 — iOS TestFlight kandidat 1.3 (priprema)

- Test-first regresioni test je prvo pao jer je Codemagic slušao istorijsku
  granu, a Xcode verzija je bila 1.2/build 7. Ažurirani su guard testovi i
  konfiguracija na aktivnu WortWelt granu `codex/wortwelt-render-release-20261206`,
  iOS verziju 1.3/build 8. `submit_to_app_store: false` ostaje uključeno.
- Provera nakon ispravke: 18 test fajlova / 126 testova prolazi,
  `npm run typecheck`, `npm run build` i organski build check (8 sitemap URL-ova)
  prolaze. Ovo potvrđuje repo konfiguraciju, ne Codemagic cloud build.
- Sledeći dozvoljeni korak je push samo ove grane da Codemagic pokuša upload
  novog build-a u App Store Connect/TestFlight. Javno slanje na App Review nije
  uključeno; TestFlight sandbox transakcija i dalje zahteva tester/uređaj.
- Push je uspeo: lokalni `HEAD` i GitHub `origin/codex/wortwelt-render-release-20261206`
  su na `6f1b75b`. Konfiguracija sada odgovara grani, ali trenutno nemam
  Codemagic build-status konektor; bez pregleda build dashboard-a ne tvrdim da
  je cloud build počeo, uspeo ili stigao u TestFlight.

## 2026-12-12 — organski rast: javni store audit

- Javni Google Play listing je ponovo otvoren i prikazuje `1+ Downloads`, dve
  slike i opis koji još tvrdi da aplikacija ima „local speaking exercise“.
  To je zastarela/neistinita funkcija prema aktuelnom proizvodu i postojećem
  lokalnom opisu; javni listing nije ažuriran.
- Javni nemački App Store listing označava jezik kao `English` uprkos nemačkom
  sadržaju. To može zbuniti pretragu i roditelje; izmena zahteva App Store
  Connect pristup i ponovno slanje lokalizacije.
- `npm test -- --run src/organicMetadata.test.ts` prolazi: 1 fajl / 20 testova.
  Time se potvrđuje lokalni canonical/robots/sitemap/structured metadata
  komplet, ne indeksiranje Google-a. Javni web pretraživač u ovom pregledu nije
  vratio WortWelt stranice za `site:wortwelt.onrender.com` upit; to nije dokaz
  da stranice nisu indeksirane.
- Metricool trenutno vraća da nijedna mreža nije povezana; Postiz auth status
  je `Not authenticated`. Zato trenutno nema zakazanih ni objavljenih
  društvenih objava. Za priključivanje zvaničnog naloga:
  https://app.metricool.com/brands/connections?blogId=8418663.
- U browseru je vidljiv autentikacioni/2FA ekran; nije uneta lozinka ili kod.
  Nisu kreirani nalozi i nisu izmenjeni javni store podaci.

## 2026-12-12 — README kao organska ulazna stranica

- Javni GitHub README je imao samo razvojni opis na srpskom i nije vodio
  nemačke roditelje do zvaničnog sajta ili prodavnica. Dodat je kratak nemački
  uvod, jasni linkovi ka PWA/roditeljskom vodiču/Google Play/App Store,
  privatnosti i podršci. Opis ne obećava dostupnost probnog perioda svima.
- Test-first: novi slučaj u `src/organicMetadata.test.ts` prvo je pao jer
  nedostajao nemački ulazni sadržaj i prodavnički linkovi; nakon README izmene
  `npm test -- --run src/organicMetadata.test.ts` prolazi (21 test).
- Završna provera: `npm test -- --run` — 18 fajlova / 127 testova prolazi;
  `npm run typecheck` prolazi; `npm run build` prolazi, uključujući organski
  build check sa 8 sitemap URL-ova.
- Promena je poslata na odobrenu granu
  `codex/wortwelt-render-release-20261206` (commit `92c348b`); nije spajana na
  podrazumevanu granu, nije objavljen društveni post, nije kreiran novi nalog i
  nije pušten Render deploy. Metricool i dalje nema povezanu mrežu, a store
  konzole u browseru zahtevaju autentikaciju.

## 2026-12-13 — Play Console pretplata i metadata blocker

- Vlasnička Play Console sesija je sada dostupna. Read-only provera je
  potvrdila aktivnu pretplatu `de.wortwelt.app.premium.monthly`, aktivan
  mesečni plan `premium-monthly` u 173 regiona, nemačku cenu 3,99 EUR i
  aktivnu ponudu `trial-7d` u 173/173 regiona. Ponuda daje 7 dana i kriterijum
  je da kupac ranije nije imao ovu pretplatu.
- Ovo je dokaz store konfiguracije, ne transakcije. Checkout/naplata,
  obnova i restore nisu testirani na licenciranom uređaju; Apple App Store
  Connect je ranije vraćao `authResult=FAILED`, pa Apple transakcija i dalje
  nije potvrđena.
- Play Console za živi nemački kratki opis izričito javlja da aplikacija neće
  biti promovisana zbog en-crte umesto em-crte. Živi dugi opis još tvrdi da
  postoji lokalna govorna vežba, što nije tačno. Konzola je ostavljena na
  listingu, ali nije sačuvana javna izmena dok se ne dobije konkretna
  akcijska potvrda; lokalni nemački opis već ima ispravnu varijantu kratkog
  teksta.
- Dopunjen je `STORE_LISTING_AUDIT_2026-12-13.md`. Nema objava, novih naloga
  ni promene Play listinga; Metricool nema povezan kanal.

## 2026-12-12 — živa provera organskog sajta i store prikaza

- U prijavljenom browseru direktno je otvoreno svih 8 URL-ova iz javnog
  `sitemap.xml`: početna stranica, roditeljski vodič i šest nemačkih vodiča.
  Svaki je prikazao očekivani naslov i sadržaj; `robots.txt` dozvoljava crawl
  i navodi isti sitemap. Render stranice trenutno odgovaraju.
- Javni Google Play DE prikaz: verzija 1.3, poslednje ažuriranje 25.10.2026,
  prag `1+ Downloads` i 2 slike. Prošireni opis i dalje netačno obećava
  „lokalnu govornu vežbu“; u aplikaciji je nema. Lokalni nemački opis u
  `store-listing/google-play/de-DE/full-description.txt` ne sadrži tu tvrdnju.
- Javni App Store DE prikaz: verzija 1.2, 3 slike, nemački opis i uslovi, ali
  polje jezika i dalje kaže English. Nema dovoljno ocena za prikaz pregleda.
  Ovo su javni metapodaci; nisu menjani u konzolama.
- Ponovljena lokalna provera: `npm test -- --run
  src/organicMetadata.test.ts src/storeMetadata.test.ts` — 2 fajla / 28 testova
  prolazi; `npm run typecheck` prolazi; `npm run build` prolazi i
  `verify-organic-build.mjs` potvrđuje 8 sitemap URL-ova.
- Sledeće dozvoljene radnje ostaju ograničene na lokalnu pripremu i proveru.
  Play/App Store metapodaci nisu menjani; društveni nalozi nisu povezani, niti
  su kreirani ili korišćeni. Broj 10.000 korisnika i 500 plaćenih pretplata
  ostaje cilj, ne ostvaren rezultat.

## 2026-12-12 — pretraga i kanal za organsku distribuciju

- Sveže javne pretrage za `site:wortwelt.onrender.com`, roditeljski vodič,
  nemački alfabet i brend „WortWelt Deutsch lernen Kinder“ vratile su prodavničke
  stranice, ali ne i naše web vodiče. Ovo je signal slabe/nepotvrđene
  indeksacije, ne dokaz da Google nijednu stranicu nema u indeksu. Sledeći
  dokaz zahteva vlasnički Google Search Console nalog i izveštaj URL Inspection.
- Javni rezultat Google Play-a još indeksira netačnu tvrdnju o lokalnoj govornoj
  vežbi. Store metapodatak nije menjan, jer nije u dozvoljenim spoljnim
  izmenama ovog projekta.
- Ponovljena provera Metricool brenda vraća da nijedna društvena mreža nije
  povezana; konekcioni URL je
  `https://app.metricool.com/brands/connections?blogId=8418663`. Bez zvaničnog
  roditeljskog kanala ne može se zakazati autentična organska objava.
- Nalozi nisu kreirani i objave nisu slane. Sledeće stvarne prepreke su Search
  Console pristup/vlasništvo, povezivanje zvaničnog roditeljskog kanala i
  odobrenje/proces za promenu javnih Play/App Store metapodataka.

## 2026-12-19 — izolovana provera roditeljskog Facebook linka

- Izolovan deploy kandidat `e87e79d` u privremenom Git worktree-u. Prvi puni
  prolaz našao je da store metadata test ne normalizuje CRLF pre čitanja
  Markdown nacrta; lokalizovano je samo testno očitavanje (`\r\n` → `\n`),
  bez promene store teksta.
- Dokaz posle ispravke: ciljano `npm test -- --run --reporter=dot
  --maxWorkers=1 --no-file-parallelism src/organicMetadata.test.ts` — 25/25;
  puno `npm test -- --run --reporter=dot --maxWorkers=1 --no-file-parallelism`
  — 17 fajlova / 129 testova; `npm run typecheck`; `npm run build` (PWA
  precache 23 stavke, organic verifier 8 sitemap URL-ova); `git diff --check`.
- Postojeća javna Facebook stranica „WortWelt Deutsch für Familien“ potvrđena
  je ulogovanom prikazu: javni opis/korice, 0 pratilaca u trenutku očitavanja.
  Nije kreirana kopija stranice. Javni `/deutsch-lernen/` još nije prikazivao
  novi Facebook link; Render servis je u tom trenutku služio commit `b1876c2`
  sa starije grane `codex/autonomous-stabilization/wortwelt-subscription-links-20260913`.
