# Chronik Obertraubenbach

Geschichte der alten Gemeinde Obertraubenbach (Landkreis Cham, selbstständig von 1818 bis Ende 1971): Ereignisse, Momente, Höfe, Familienlinien und die Quellen dazu.

## Einen Eintrag hinzufügen

1. Passende Vorlage aus `vorlagen/` kopieren.
2. In den Ordner unter `inhalte/` legen (`ereignisse`, `momente`, `hoefe` oder `familien`) und ausfüllen. Das geht direkt auf GitHub im Browser.
3. Neue Quelle? Zuerst in `inhalte/quellen.yml` eintragen und das Kürzel im Eintrag nennen.
4. Speichern. Die Website baut sich neu. Fehlt eine Quelle, bricht der Bau mit einer klaren Meldung ab.

Höfe mit ihren Besitzern stehen in `inhalte/anwesen.yml` (Wechsel nur bis 1946), Einwohner und Bürgermeister in `inhalte/gemeinde.yml`. Nacherzählte Sagen aus Büchern brauchen in `momente` statt einer Einwilligung `art: nacherzählt` und eine Quelle. Einzelne Personen kommen als eine Zeile in `inhalte/namen.yml`, Soldaten in `inhalte/gefallene.yml`.

## Regeln

- **Keine Angabe ohne Quelle.** Status: `belegt`, `überliefert` (nur aus zweiter Hand) oder `ungeklärt` (Widerspruch oder erschlossen).
- **Keine lebenden Personen** ohne schriftliche Einwilligung. Ausnahme: Familiennamen, die schon öffentlich mit einem Hof verbunden sind. Bei Verstorbenen gelten als Richtschnur die Fristen der Standesämter: Geburten 110, Ehen 80, Sterbefälle 30 Jahre.
- **Git vergisst nicht.** Was einmal hochgeladen ist, bleibt im Verlauf. Ungeprüftes gehört nicht in dieses Repo, auch nicht vorübergehend.
- **Fotos und Zeitungsartikel** nur mit geklärten Rechten. Archivscans verlinken statt kopieren.

## Lizenz und Kontakt

Die Texte in `inhalte/` stehen unter [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.de), siehe `LICENSE.md`. Ansprechpartner ist Christian Götz, mail@christian-goetz.de.

## Lokal ansehen

`npm install`, dann `npm run dev`
