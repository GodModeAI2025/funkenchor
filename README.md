# Funkenchor

Öffne **[index.html](index.html)** per Doppelklick in einem aktuellen Browser. Die Datei enthält Spiel, Anleitung, Grafik und Klang. Für Solo und die Staffel an einem Gerät kannst du offline bleiben. Du brauchst weder ein Konto noch einen Build.

## Die erste Melodie

Auf der Lichtung kannst du alle vier Stimmen ausprobieren. Wähle **Spiel starten**. Solange „Gut zuhören“ zu sehen ist, spielt der Chor vor. Bei „Jetzt nachspielen“ bist du dran. Tippe die Figuren der Reihe nach an oder spiele mit den Zifferntasten. Dasselbe Wesen kann zweimal direkt nacheinander singen. Zwischen zwei Tönen erlischt das Licht.

| Taste | Stimme | Zeichen | Note |
| --- | --- | --- | --- |
| 1 | Finu | Raute | C4 |
| 2 | Luma | Stern | E4 |
| 3 | Nox | Mond | G4 |
| 4 | Piri | Herz | C5 |

Die Szene zeigt den aktuellen Ton mit Name, Taste und Zeichen. Eine Live-Region meldet den Schritt ebenfalls. Ein langsames Vorspiel lässt mehr Zeit zum Lesen. Mit **M** schaltest du den Ton um, mit **P** pausierst du oder setzt fort. **Tab** und **Eingabe** bedienen Schaltflächen, **Esc** schließt einen Dialog oder pausiert das Spiel.

## Drei Wege zum Waldkonzert

- **Herausforderung** startet mit einem Ton. Für jede richtige Antwort kommt hinten ein zufälliger Ton dazu. Nach Runde acht kannst du endlos weiterspielen.
- **Üben** bietet zusätzlich „Wiederholen“. Damit beginnt die aktuelle Runde von vorn. Modus und Tempo wählst du unter den Starttasten. Ruhig, Normal und Flink verändern nur das Vorspiel.
- **Zu zweit** spielt ihr eine Staffel mit einem gemeinsamen Ziel von acht Runden. Person 1 wählt den ersten Ton. Person 2 startet das Vorspiel, antwortet und fügt nach dem Erfolg einen Ton hinzu. Dann ist Person 1 dran. Am selben Gerät reicht ihr es jeweils nach der Ergänzung weiter. Bei einer Revanche wechselt der Start.

Du hast für jede Antwort beliebig viel Zeit. Beim ersten Fehlton kannst du die richtige Melodie und deine Eingabe vergleichen. Die vier Bestwerte für Herausforderung, Üben, lokale Staffel und Gerätestaffel zählen vollständig gelöste Runden.

## Zwei Geräte

1. Öffnet die Datei in beiden Browsern und wählt **Zu zweit → Zwei Geräte**. Nutzt möglichst dasselbe lokale Netz.
2. Person 1 wählt **Neue Einladung** oder **Staffel fortsetzen** und gibt den Einladungscode privat an Person 2 weiter.
3. Person 2 wählt **Einladung annehmen**, fügt den Code ein und klickt auf **Antwort erstellen**. Den Antwortcode gibt sie an Person 1 zurück.
4. Person 1 fügt die Antwort ein und wählt **Verbinden**. Sobald die Spielansicht erscheint, nennt sie auf jedem Gerät die eigene Rolle. Nur die aktive Seite kann spielen. Person 1 steuert nach dem Ergebnis die Revanche oder das Endlosspiel.
5. Bei Trennung verwirft der Browser die Verbindung. Person 1 wählt **Neu verbinden → Staffel fortsetzen**. Tauscht zwei frische Codes aus. Nach einem Neuladen führt der Weg über „Zu zweit“. Der letzte bestätigte Stand von Person 1 gilt. Eine angefangene Antwort wird neu vorgespielt.

Teilt Codes nur mit der vorgesehenen Person. Sie enthalten kurzfristige Verbindungsdaten und können lokale Netzadressen offenlegen. Wenn das Kopieren gesperrt ist, nutze den markierten Text und das Kopiermenü des Systems. Lösche den Code anschließend bei Bedarf aus der Zwischenablage. Verbindungsaufbau und Spielzüge laufen über WebRTC ohne vorgegebene STUN- oder TURN-Server. Netzisolation, Adressfilter oder fehlende lokale Namensauflösung können den direkten Austausch verhindern. Dann könnt ihr die lokale Staffel wählen. Die unterstützten Browser und Testgrenzen stehen im [Prüfnachweis](NACHWEIS.md).

## Pause und Speicherung

Beim Verbergen des Fensters oder einer Audio-Unterbrechung pausiert eine laufende Phrase. Mit **Fortsetzen** hörst du sie von vorn. Das gilt auch in der Herausforderung. Die Wertung ist für den privaten Gebrauch gedacht.

**Stopp → Später fortsetzen** lässt die Runde im jeweiligen Modus stehen. Mit **Partie beenden** verwirfst du diesen Stand. Die Einstellungen auf der Lichtung erlauben das Zurücksetzen aller lokalen Werte nach Bestätigung. Solange Speichern möglich ist, liegen Einstellungen, Bestwerte und Spielstände unter `funkenchor.v1` im lokalen Browserspeicher. Bei gesperrtem oder vollem Speicher erscheint eine Warnung. Auf einem zweiten Gerät bleibt nur der eigene Bestwert der gemeinsamen Partie gespeichert. Die App speichert keine Einladung, Antwort oder WebRTC-Adresse. Ein Umzug der Datei, ein anderer Browser oder ein privates Fenster kann den Zugriff auf ältere Spielstände verhindern.

## Herkunft und Nutzung

Für dieses Projekt entstanden die vier Glühwesen, Zeichen, Zweige, der Canvas-Nachtwald, die SVG-Symbole, Texte und die Klänge aus vier sanft ein- und ausklingenden Sinusanteilen je Stimme. Das Spiel nutzt eingebaute Browserfunktionen und die vor Ort verfügbaren Systemschriften. Es enthält keine zugekauften oder heruntergeladenen Grafiken, Schriftdateien, Samples, Musikstücke oder Laufzeitbibliotheken. Der Verweis auf [das private Projekt](https://github.com/GodModeAI2025/funkenchor) öffnet GitHub erst auf Wunsch. Es gibt keine Analyse- oder Werbedienste.

Die Freigabe für die übergebenen Inhalte steht in [LIZENZ.md](LIZENZ.md). Die Browserprüfungen im privaten Repository verwenden das separat bereitgestellte Playwright. Im Spielpaket wird es nicht benötigt.
