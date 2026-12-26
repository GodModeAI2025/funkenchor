# Architektur von Funkenchor

## Grafik und Steuerung · 26. Dezember 2026

Im Querformat richten sich Figuren und ihre Sprunghöhe nach der sichtbaren Höhe mit eingeblendeter Browserleiste. Die Taste „Zu zweit“ bleibt unter Nox frei. Auf breiten, flachen Anzeigen stehen die Optionen neben dem Start.

SVG und CSS zeigen dieselbe Stimme, für die Web Audio den Ton spielt. Der Zeitplan der Folge bleibt unabhängig vom visuellen Effekt. Ein Fensterwechsel räumt die aktive Wiedergabe auf.

Beim Wechsel von vier Spalten auf zwei muss die Pfeilnavigation dem sichtbaren Raster folgen. Ein Fensterwechsel unterbricht die Folge. Die Wiederholung bleibt dem Üben vorbehalten.

Die Umsetzung liegt in [`index.html`](../index.html), [`tests/spiel.cjs`](../tests/spiel.cjs).

Die [Vergleichsbilder und die Prüfschritte](../PROMPT.md#bildvergleich) gehören zur Dokumentation. Das Spiel lädt das GIF nie. Die Tests öffneten die HTML-Datei lokal und über HTTP in Chromium, Firefox und WebKit. Die schmale Ansicht ist eine Simulation.

Die Hinweise aus [Game Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) und [GameDev Skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) wurden für die Reihenfolge der Prüfung genutzt. Erst eine Spielaktion ausführen, dann Eingabe und Rückmeldung getrennt beurteilen. Die vorhandenen Browserprüfungen übernehmen die Wiederholung. Dafür braucht die Spielseite keinen zusätzlichen Dienst.
