# Funkenchor · TURN-Nachtest am 21. Dezember 2026

> **Aktuelle Fassung vom 26. Dezember 2026** · [Bedienung und Bildvergleich](PROMPT.md) · [Umsetzung und Tests](docs/ARCHITEKTUR.md)
>
> SHA-256 der aktuellen `index.html` ist `7ec2609680ce20e4c3000929bafd928b9be34ad5962ffdbe0ba3736b6f12af95`.
>
> Die Messwerte und Netzwerktests im ursprünglichen Bericht unten gelten für den damaligen Stand.

Lokale Einzeldatei `index.html` mit SHA-256 `3c35f2197a97fe5482a5c556ab9bc1e0afcf833c7b5a3715b59dcecd8953dc0c`. Der [frühere Direktnachweis](DIREKT-1f9f536.md) gehört zum Stand `1f9f536` und bleibt separat erhalten.

## Über ein eigenes Relay gespielt

Pro Test liefen zwei getrennte Browserprozesse auf demselben Mac. Auf beiden Seiten wurde im [Verbindungsdialog](Bilder/TURN.png) der eigene Dienst eingetragen. Die isolierte coturn-Instanz war nur über 127.0.0.1 erreichbar. Die Browser nutzten ihre normale mDNS-Einstellung. Die Spiele liefen per Doppelklick-Datei im Browser über `file://`.

| Browserpaar | Ausgewähltes ICE-Paar auf beiden Seiten | Staffel, Abbruch, Neuverbindung und Revanche |
| --- | --- | --- |
| Chromium 160 und Chromium 160 | relay ↔ relay | Bestanden |
| Chromium 160 und WebKit 26.6 | relay ↔ relay | Bestanden |
| WebKit 26.6 und WebKit 26.6 | relay ↔ relay | Bestanden |

Der Test nutzte echte Einladungen und Antworten über die Oberfläche sowie eine isolierte Zwischenablage. Beide Seiten sendeten und empfingen Züge. Die über `getStats()` gemessenen Bytezähler stiegen auf beiden Seiten vor und nach der Neuverbindung. Beispielsweise stieg in der gemischten Partie der Versand in Chromium von 1.403 auf 2.047 Bytes und der Empfang von 1.243 auf 2.147 Bytes. WebKit meldete die Gegenwerte. Nach der Trennung wurde die Folge 3–3 wiederhergestellt, ergänzt und nach einem Fehlton auf beiden Seiten verglichen. Die Revanche wechselte die Startperson. Verfrühte, doppelte und von der falschen Seite eingehende Züge blieben wirkungslos.

Die Prüfungen fanden die zufällig erzeugten TURN-Zugangsdaten weder in dekodierten Codes noch in Spielständen, Sitzungsspeicher oder Browserkonsole. Bei falschem Passwort entstand kein Code und keine direkte Ersatzverbindung. „Neu versuchen“ öffnete leere Eingabefelder. Nach Eingabe gültiger Daten funktionierte die Staffel. Alle Testinstanzen wurden beendet und ihre lokalen UDP-Ports wieder freigegeben.

## Direktverbindung und Offline-Spiel

Mit der Standardkonfiguration von Chromium kam hier weiterhin kein direkter Kanal zustande. Der Wechsel über den Hinweis zum TURN-Formular funktionierte. WebKit meldete fehlende lokale Adressen. Der separate Direktlauf mit lokalen Adressen über die Chromium-Testoption `--disable-features=WebRtcHideLocalIpsWithMdns` bestand erneut. Die App setzt diesen Schalter nicht.

Die Offline-Ausgabe benötigt keinen Dienst für Solo oder die Staffel an einem Gerät. Die Wiederaufnahme nach einem Chromium-Rendererabsturz und nach einer Audio-Unterbrechung wurde erneut geprüft. Der Tabwechsel wurde simuliert.

## Grenzen

Geprüft wurde lokales TURN über UDP mit Playwright 1.63.0, Chromium 160.0.8195.19 und WebKit 26.6. Externe Dienste, fremde Netze, TCP/TLS, physische Geräte und externe Passwortmanager wurden nicht geprüft. Ein eigener erreichbarer TURN-Dienst muss für den Relay-Modus vorhanden sein. Er wird nicht mitgeliefert.
