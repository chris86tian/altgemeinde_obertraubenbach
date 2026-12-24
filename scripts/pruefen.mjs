import { lade } from './inhalte.mjs'
const { daten, fehler } = lade()
if (fehler.length) { console.error('Bitte korrigieren:\n- ' + fehler.join('\n- ')); process.exit(1) }
console.log(`Alles in Ordnung: ${daten.ereignisse.length} Ereignisse, ${daten.momente.length} Momente, ${daten.namen.personen.length} Personen, ${daten.quellen.ausgewertet.length} Quellen.`)
