# Lokale Prüfungen

Im Projektverzeichnis mit Node.js und einem verfügbaren Playwright-Paket ausführen. Die Spiel-App hat keine Paketabhängigkeiten. Die Tests schreiben Bilder und temporäre Browserdaten im Arbeitsordner. Die Browser starten mit frischen Profilen. Bei abweichenden Browserpfaden können `CHROME_BIN` und `WK_BIN` gesetzt werden. Das Testziel lässt sich mit `TEST_HTML` auf die entpackte Einzeldatei legen.

```sh
mkdir -p .work
export TMPDIR="$PWD/.work"
node tests/spiel.cjs
node tests/spiel.cjs webkit
node tests/ansichten.cjs
node tests/ansichten.cjs webkit
node tests/wege.cjs
node tests/unterbrechung.cjs
node tests/staffel.cjs
```

Der letzte Test benötigt einen erreichbaren direkten WebRTC-Kanal. Für einen isolierten lokalen Chromium-Test ohne mDNS-Maskierung kann `ICE_DIRECT=1 node tests/staffel.cjs` eingesetzt werden. Damit können die beiden Testbrowser ihre lokalen Adressen sehen. Die Verbindungscodes verbleiben im Arbeitsspeicher. Den Schalter nur für den lokalen Test verwenden. Die Einschränkungen der geprüften Umgebung stehen in [NACHWEIS.md](../NACHWEIS.md).

`unterbrechung.cjs` beendet den eigenen Chromium-Test-Renderer absichtlich. `wege.cjs` blockiert die ausgehende GitHub-Navigation vor dem Versand. Die Testskripte ersetzen das Schreiben in die Systemzwischenablage durch einen lokalen Puffer im Browserkontext. Die RTC-Verbindung selbst wird nicht ersetzt.

## Getrennte TURN-Prüfung

Der Relay-Test nutzt zusätzlich Python 3, eine separat verfügbare coturn-Installation, POSIX-FIFOs und `lsof`. Setze `TURNSERVER` auf den absoluten Pfad zum Programm `turnserver`. Die Tests reservieren einen freien lokalen Portbereich, binden den Dienst an 127.0.0.1 und erlauben nur die lokale Gegenstelle. Zufällige Anmeldedaten gehen über eine Pipe an coturn und über die Standardeingabe an den Test. Der Dienst schreibt keine Testprotokolle. Nach jedem Lauf wird der Prozess beendet und der UDP-Port geprüft.

```sh
python3 tests/relay.py chromium chromium
python3 tests/relay.py chromium webkit
python3 tests/relay.py webkit webkit
```

Der Test setzt auf beiden Seiten die sichtbaren TURN-Felder. Er prüft kopierte und dekodierte Codes, lokalen Speicher, Sitzungsspeicher, Browserkonsole und das ausgewählte ICE-Kandidatenpaar mit Zuwachs der gesendeten und empfangenen Bytes. Bei Chromium als erster Seite prüft er zusätzlich fehlerhafte Eingaben, Abwahl, falsches Passwort und den erneuten Versuch. Der Test verwendet keinen Schalter zur Aufhebung der mDNS-Maskierung. Die lokale Testkonfiguration ist ausschließlich für diese isolierte Prüfung bestimmt.
