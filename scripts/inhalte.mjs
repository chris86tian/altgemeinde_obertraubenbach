// Liest alle Dateien aus inhalte/ und prüft sie. Wird vom Build und von "npm run pruefen" benutzt.
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse } from 'yaml'

export const wurzel = join(dirname(fileURLToPath(import.meta.url)), '..', 'inhalte')
const THEMEN = ['Name', 'Gut Hötzing', 'Gemeinde', 'Dorfleben']
const STATUS = ['belegt', 'überliefert', 'ungeklärt']

function ordner(name) {
  const pfad = join(wurzel, name)
  if (!existsSync(pfad)) return []
  return readdirSync(pfad).filter(d => d.endsWith('.md')).map(datei => {
    const m = readFileSync(join(pfad, datei), 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
    if (!m) throw new Error(`${name}/${datei}: Der Kopf zwischen den --- Zeilen fehlt.`)
    return { id: datei.slice(0, -3), datei: `${name}/${datei}`, ...parse(m[1]), text: m[2].trim() }
  })
}

export function lade() {
  const yml = d => parse(readFileSync(join(wurzel, d), 'utf8'))
  const nachZeit = (a, b) => a.sortierung - b.sortierung
  const daten = {
    ereignisse: ordner('ereignisse').sort(nachZeit),
    momente: ordner('momente').sort(nachZeit),
    hoefe: ordner('hoefe'),
    familien: ordner('familien'),
    orte: yml('orte.yml'),
    anwesen: yml('anwesen.yml'),
    gemeinde: yml('gemeinde.yml'),
    namen: yml('namen.yml'),
    gefallene: yml('gefallene.yml'),
    quellen: yml('quellen.yml'),
    seite: yml('seite.yml'),
  }
  const fehler = []
  const kuerzel = new Set(daten.quellen.ausgewertet.map(q => q.id))
  const pruefeQuellen = (wo, liste) => {
    if (!liste?.length) fehler.push(`${wo}: keine Quelle angegeben.`)
    for (const q of liste ?? []) if (!kuerzel.has(q)) fehler.push(`${wo}: Quelle "${q}" steht nicht in quellen.yml.`)
  }
  for (const e of [...daten.ereignisse, ...daten.hoefe, ...daten.familien]) {
    pruefeQuellen(e.datei, e.quellen)
    if (!STATUS.includes(e.status)) fehler.push(`${e.datei}: status muss ${STATUS.join(', ')} sein.`)
  }
  for (const e of daten.ereignisse) {
    if (!THEMEN.includes(e.thema)) fehler.push(`${e.datei}: thema muss ${THEMEN.join(', ')} sein.`)
  }
  for (const e of [...daten.ereignisse, ...daten.momente]) {
    if (typeof e.sortierung !== 'number') fehler.push(`${e.datei}: sortierung muss eine Zahl sein.`)
    if (!e.titel || !e.zeit || !e.text) fehler.push(`${e.datei}: titel, zeit oder Text fehlt.`)
  }
  for (const m of daten.momente) {
    // Erzähltes braucht eine Einwilligung, Nacherzähltes aus Büchern eine Quelle
    if (m.art === 'nacherzählt') { pruefeQuellen(m.datei, m.quellen); continue }
    if (m.einwilligung !== 'ja' && m.einwilligung !== true) fehler.push(`${m.datei}: ohne schriftliche Einwilligung nicht veröffentlichen.`)
  }
  pruefeQuellen('orte.yml', daten.orte.quellen)
  for (const o of daten.orte.orte) if (o.quellen) pruefeQuellen(`orte.yml (${o.name})`, o.quellen)
  const ortsnamen = daten.orte.orte.map(o => o.name)
  pruefeQuellen('anwesen.yml', daten.anwesen.quellen)
  pruefeQuellen('gemeinde.yml', daten.gemeinde.quellen)
  for (const o of daten.anwesen.anwesen) {
    if (!ortsnamen.includes(o.ort)) fehler.push(`anwesen.yml: Ort "${o.ort}" steht nicht in orte.yml.`)
    for (const h of o.haeuser) {
      const wo = `anwesen.yml (${o.ort} Nr. ${h.nr})`
      if (h.hof && !daten.hoefe.some(x => x.id === h.hof)) fehler.push(`${wo}: hof "${h.hof}" gibt es nicht in inhalte/hoefe/.`)
      for (const [zeit, name] of h.besitzer) {
        if (!name) fehler.push(`${wo}: Name eines Besitzers fehlt.`)
        if (Number(String(zeit).match(/\d{4}/)?.[0]) > 1946) fehler.push(`${wo}: Besitzwechsel nach 1946 bitte weglassen (${zeit}).`)
      }
    }
  }
  for (const p of daten.namen.personen) {
    const wo = `namen.yml (${p.vorname} ${p.name})`
    pruefeQuellen(wo, p.quelle && [p.quelle])
    if (!ortsnamen.includes(p.ort)) fehler.push(`${wo}: Ort "${p.ort}" steht nicht in orte.yml.`)
    if (!p.was) fehler.push(`${wo}: was fehlt.`)
  }
  for (const p of Object.values(daten.gefallene).flat()) {
    const wo = `gefallene.yml (${p.vorname} ${p.name})`
    pruefeQuellen(wo, p.quelle && [p.quelle])
    if (!ortsnamen.includes(p.ort)) fehler.push(`${wo}: Ort "${p.ort}" steht nicht in orte.yml.`)
  }
  return { daten, fehler }
}
