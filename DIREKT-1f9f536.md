# Funkenchor · Prüfnachweis vom 21. Dezember 2026

Geprüft wurde die lokale Einzeldatei `index.html` mit SHA-256 `bfce5be87008003e6d59292833573cd56f213d7034c90d08961c350d9efa9597`. Die Tests nutzten Playwright 1.63.0 auf macOS mit Chromium 160.0.8195.19 und WebKit 26.6.

## Bestanden

- In beiden Browsern über `file://` mit Klicks, Tastatur und emuliertem Touch gespielt. Acht Runden stumm nach sichtbaren Zeichen gelöst, Sieg und Endlosrunde neun erreicht. Üben, lokale Staffel mit Startwechsel, falsche Reihenfolge, Folgenvergleich, Neustart, Zurücksetzen und getrennte Rekorde geprüft.
- Klangprobe erst nach Geste, ein Satz aus vier Oszillatoren pro Touch, Licht bei Stummschaltung, Lautstärke, gehaltene Taste, Eingabesperre beim Vorspiel, Wiederholtaste, Tempowechsel, Pause und Stopp geprüft. Keine Spieltimer oder aktiven Stimmen nach dem Abbruch.
- Zweimal Luma direkt hintereinander auf derselben Taste vorgespielt. Gemessene Lichtpausen in Millisekunden bei Ruhig, Normal und Flink lagen in Chromium bei 488, 336 und 234, in WebKit bei 487, 335 und 234.
- In beiden Browsern den Tab während des Vorspiels ohne Rückfrage geschlossen und im selben Profil den gespeicherten Stand wieder geöffnet. In Chromium zusätzlich den Test-Renderer während Runde zwei zum Absturz gebracht. Nach dem Wiederöffnen stimmte der gespeicherte Zustand exakt überein. Nach `AudioContext.suspend()` und simuliertem Tabwechsel startete die unterbrochene Folge nach Bestätigung von vorn.
- Touchansichten in 320 × 568, 390 × 844, 512 × 320, 768 × 1024 und 1024 × 680 getestet. Start, Spiel, Wechsel und Üben kontrolliert, darunter reduzierte Bewegung. Fehlender Ton, gesperrter Speicher, fehlerhafter Spielstand, manuelles Kopieren, fehlendes WebRTC und Rückkehr zur lokalen Staffel wurden geprüft.
- **WebRTC** mit zwei isolierten Chromium-Prozessen auf demselben Rechner. Einladung und Antwort über die Oberfläche übertragen, Züge in beide Richtungen gespielt, fehlerhafte Codes, falsche Rolle, falsche Phase und alte Nachricht verworfen. Nach Trennung in der Antwortphase per neuer Einladung die Folge 3–3 wiederhergestellt, ergänzt, Fehlton beidseitig verglichen und Revanche mit Startwechsel gespielt. Kein Verbindungsdatensatz im lokalen Speicher.

## Grenzen

Der echte Datenkanal funktionierte im Test mit direkten lokalen Adressen über die Chromium-Testoption `--disable-features=WebRtcHideLocalIpsWithMdns`. Die App setzt keine Browseroptionen. Mit den standardmäßig anonymisierten mDNS-Adressen kam hier kein Kanal zustande. Das getestete WebKit stellte keine lokale Adresse bereit und zeigte den Ausweichweg. Für entfernte Netze gibt es keinen Relay-Dienst.

Keine Abnahme auf physischen Mobilgeräten, über verschiedene Rechner oder Netze, mit Screenreader oder per Hörprobe am Lautsprecher. Die Zwischenablage war im Test isoliert. Der GitHub-Klick wurde vor dem Versand abgefangen und die Zieladresse geprüft. Das Ausblenden des Tabs wurde als Browserereignis simuliert. Der Chromium-Rendererabsturz war echt.

[Startansicht](Bilder/Start.png) · [Spielansicht](Bilder/Spiel.png) · [Telefon](Bilder/Telefon.png) · [Querformat](Bilder/Quer.png)
