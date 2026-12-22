# Das nächste Wort

Ein Point-and-Click-Adventure über Maschinen, die reden, und Menschen, die es nicht tun.

Die Erfinderin Fenna repariert Großvaters Wortmaschine, damit die ihr einen schwierigen Brief schreibt. Dabei lernt man, wie große Sprachmodelle (LLMs) funktionieren: Tokens, Embeddings, Training, Temperatur, Attention, Halluzinationen, menschliches Feedback und Kontext. Und was sie einem nicht abnehmen können.

## Spielen

`index.html` im Browser öffnen. Es gibt nichts zu installieren und nichts zu bauen.

| Eingabe | Wirkung |
|---|---|
| Linksklick | hingehen, nehmen, benutzen, reden |
| Rechtsklick oder langes Tippen | ansehen |
| Gegenstand anklicken, dann ein Ziel | Gegenstand benutzen |
| Doppelklick | rennen |
| Leertaste | alles Anklickbare zeigen, im Dialog: weiter |
| H / N / Esc | Hinweis / Notizbuch / Menü |

Gespeichert wird im Browser: automatisch und auf sechs Plätzen. Ein Code überträgt den Spielstand auf andere Geräte.

## Fakten und Quellen

Fennas Notizbuch sammelt im Spiel 16 Einträge, jeweils mit Quelle und dem Hinweis, was das Spiel vereinfacht. Alle Einträge stehen am Anfang von `js/story.js`. Figuren und Handlung sind erfunden.

## Aufbau

| Datei | Inhalt |
|---|---|
| `js/story.js` | Geschichte, Dialoge, Rätselkette, Notizbuch |
| `js/minigames.js` | die Rätsel |
| `js/art.js` | alle Bilder als SVG |
| `js/audio.js` | Musik, Geräusche und Stimmen, live erzeugt |
| `js/engine.js` | Laufen, Inventar, Dialoge, Speichern |
| `js/main.js` | Titelbild, Menüs, Tastatur |
| `css/game.css` | Gestaltung |

## Datenschutz

Das Spiel sammelt keine Daten. Die Schriften werden von Google Fonts geladen; ohne Internet springen Systemschriften ein. Falls der Browser natürliche Online-Stimmen anbietet, kann er den Dialogtext zum Vorlesen an seinen Anbieter senden. Das lässt sich in den Einstellungen abschalten.

Erstellt mit Unterstützung von Claude.
