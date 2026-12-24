# Chronik Obertraubenbach

Geschichte der alten Gemeinde Obertraubenbach (Landkreis Cham, selbstständig von 1818 bis Ende 1971): Ereignisse, Momente, Höfe, Familienlinien und die Quellen dazu.

## Einen Eintrag hinzufügen

1. Passende Vorlage aus `vorlagen/` kopieren.
2. In den Ordner unter `inhalte/` legen (`ereignisse`, `momente`, `hoefe` oder `familien`) und ausfüllen. Das geht direkt auf GitHub im Browser.
3. Neue Quelle? Zuerst in `inhalte/quellen.yml` eintragen und das Kürzel im Eintrag nennen.
4. Speichern. Sobald die Seite live ist (siehe unten), baut sie sich neu. Fehlt eine Quelle, bricht der Bau mit einer klaren Meldung ab.

Einzelne Personen kommen als eine Zeile in `inhalte/namen.yml`.

## Regeln

- **Keine Angabe ohne Quelle.** Status: `belegt`, `überliefert` (nur aus zweiter Hand) oder `ungeklärt` (Widerspruch oder erschlossen).
- **Keine lebenden Personen** ohne schriftliche Einwilligung. Bei Verstorbenen gelten als Richtschnur die Fristen der Standesämter: Geburten 110, Ehen 80, Sterbefälle 30 Jahre.
- **Git vergisst nicht.** Was einmal hochgeladen ist, bleibt im Verlauf. Ungeprüftes gehört nicht in dieses Repo, auch nicht vorübergehend.
- **Fotos und Zeitungsartikel** nur mit geklärten Rechten. Archivscans verlinken statt kopieren.

## Vor der Veröffentlichung

- [ ] E-Mail-Adresse und Anschrift fürs Impressum in `inhalte/seite.yml` eintragen
- [ ] Lizenz festlegen
- [ ] In den Repo-Einstellungen unter Pages "GitHub Actions" als Quelle wählen
- [ ] In `.github/workflows/seite.yml` die Zeile mit `push` einkommentieren

## Lokal ansehen

`npm install`, dann `npm run dev`
