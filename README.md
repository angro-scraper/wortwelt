# WortWelt — Deutsch lernen für Kinder

WortWelt ist eine spielerische Lernwelt für Kinder, die Deutsch entdecken:
mit den 30 Zeichen des deutschen Alphabets (A–Z, Ä, Ö, Ü und ß), passenden
Wörtern, Nachspuren, kleinen Spielen, Zahlen und kurzen Geschichten.

- [WortWelt im Browser öffnen](https://wortwelt.onrender.com/)
- [Kostenlose Ideen und Familien-Guide](https://wortwelt.onrender.com/deutsch-lernen/)
- [Bei Google Play laden](https://play.google.com/store/apps/details?id=de.wortwelt.app)
- [Im App Store ansehen](https://apps.apple.com/de/app/wortwelt/id6799439071)
- [Datenschutz](https://wortwelt.onrender.com/privacy) · [Hilfe und Support](https://wortwelt.onrender.com/support)

WortWelt enthält keine Werbung, kein Benutzerkonto, keine Analytik und keine
Mikrofonübung. Profile und Lernfortschritt bleiben lokal auf dem Gerät. Die
Stores zeigen vor einem Kauf den aktuellen Preis und ob eine Probezeit verfügbar
ist. Ein Store-Eintrag garantiert keine Verfügbarkeit in jedem Land.

---

## Technische Projektinfo

WortWelt je samostalna, offline-first PWA za decu koja nemački uče kroz
slova, reči, pisanje, igre, brojanje i kratke priče.

## MVP sadržaj

- nemačka abeceda: A–Z, Ä, Ö, Ü i ß, uz tri nemačke reči po lekciji;
- lokalni MP3 zapisi za 30 slova, 90 reči, brojeve 0–10, povratne poruke i
  tri priče sa segmentima;
- učenje slova, izbor slike, pisanje prstom, igra prepoznavanja reči i
  brojanje količina;
- tri originalne kratke nemačke priče sa pitanjem razumevanja;
- lokalni napredak, zvezdice i roditeljski ekran za profile i ton;
- PWA manifest, offline pre-cache i Capacitor Android/iOS omoti.

## Privatnost

Nema naloga, reklama, analitike, mikrofona niti mrežnih zahteva tokom rada
aplikacije. Napredak ostaje u `localStorage` na uređaju. Reprodukcija koristi
isključivo lokalno spakovane MP3 datoteke; aplikacija nema sistemski TTS
fallback.

## Lokalni rad

```powershell
npm ci
npm test
npm run typecheck
npm run build
npm run cap:sync
```

Za Android debug proveru, uz lokalno podešen Android SDK:

```powershell
Set-Location android
.\gradlew.bat :app:assembleDebug
```

iOS projekat se generiše na Windows-u, ali potpisivanje i Xcode build zahtevaju
macOS sa CocoaPods/Xcode okruženjem.

## Audio paket

Audio datoteke su unapred generisane nemačkim neuralnim glasom `de-DE-KatjaNeural`
i čuvaju se u `static/audio/de`. Generator se pokreće samo tokom izrade paketa:

```powershell
npm run audio:generate
```

Korisnički uređaj nikada ne pokreće taj generator niti koristi TTS.
