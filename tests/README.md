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
