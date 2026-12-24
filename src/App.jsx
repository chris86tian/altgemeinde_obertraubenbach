import { useEffect, useMemo, useState } from 'react'
import daten from 'virtual:inhalte'
import Landschaft from './Landschaft.jsx'

const { ereignisse, momente, hoefe, familien, namen, gefallene, orte, quellen, seite } = daten
const SEITEN = [['chronik', 'Chronik'], ['momente', 'Momente'], ['hoefe', 'Orte und Höfe'], ['familien', 'Familien'], ['gefallene', 'Gefallene'], ['quellen', 'Quellen'], ['mitmachen', 'Mitmachen']]
const STATUS = {
  belegt: 'In einer amtlichen Quelle oder einem Nachschlagewerk nachgelesen.',
  überliefert: 'Steht in einer Darstellung aus zweiter Hand. Das Original haben wir noch nicht gesehen.',
  ungeklärt: 'Quellen widersprechen sich, oder die Angabe ist nur erschlossen.',
}
const quelleNach = Object.fromEntries(quellen.ausgewertet.map(q => [q.id, q]))
const suchtext = e => `${e.zeit} ${e.titel} ${e.text} ${e.offen ?? ''}`.toLowerCase()

// *kursiv* für alte Schreibweisen
const Text = ({ children }) => children.split('\n\n').map((absatz, i) => (
  <p key={i}>{absatz.split(/\*(.+?)\*/).map((t, j) => (j % 2 ? <em key={j}>{t}</em> : t))}</p>
))
const Status = ({ wert }) => <span className={`status ${wert}`} title={STATUS[wert]}>{wert}</span>
const Belege = ({ ids }) => (
  <p className="belege">{ids.length > 1 ? 'Quellen: ' : 'Quelle: '}
    {ids.map((id, i) => <span key={id}>{i > 0 && ', '}<a href={`#q-${id}`}>{quelleNach[id].titel}</a></span>)}
  </p>
)
const Offen = ({ children }) => children ? <p className="offen"><strong>Noch offen:</strong> {children}</p> : null

function Chronik() {
  const [thema, setThema] = useState('')
  const [suche, setSuche] = useState('')
  const themen = useMemo(() => [...new Set(ereignisse.map(e => e.thema))], [])
  const treffer = ereignisse.filter(e => (!thema || e.thema === thema) && suchtext(e).includes(suche.trim().toLowerCase()))
  return (
    <section className="innen">
      <div className="kopf">
        <h2>Was wann geschah</h2>
        <div className="werkzeug">
          <input id="suche" type="search" placeholder="Suchen, z. B. Nanzing" aria-label="Chronik durchsuchen" value={suche} onChange={e => setSuche(e.target.value)} />
          <div className="filter" role="group" aria-label="Nach Thema filtern">
            {['', ...themen].map(t => <button key={t} aria-pressed={thema === t} onClick={() => setThema(t)}>{t || 'Alles'}</button>)}
          </div>
        </div>
      </div>
      {treffer.length === 0 && <p>Dazu gibt es noch keinen Eintrag. <a href="#mitmachen">Wissen Sie etwas darüber?</a></p>}
      <ol className="zeitstrahl">
        {treffer.map(e => (
          <li key={e.id} id={`e-${e.id}`}>
            <div className="zeit">{e.zeit}</div>
            <article>
              <h3>{e.titel}</h3>
              <Text>{e.text}</Text>
              <Offen>{e.offen}</Offen>
              <div className="fuss"><Status wert={e.status} /><Belege ids={e.quellen} /></div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}

const FRAGEN = [
  'Wie hießen die Höfe im Dorf, und wer hat dort gewohnt?',
  'Wo sind Sie zur Schule gegangen, und wie kamen Sie hin?',
  'Wie war es, als die Gemeinde 1972 zu Schorndorf kam?',
  'Was wurde an der Kirchweih in Nanzing gemacht?',
  'Welches Foto zeigt das Dorf, wie es heute nicht mehr aussieht?',
]
const Momente = () => (
  <section className="innen">
    <div className="kopf"><h2>Geschichten aus dem Dorf</h2></div>
    {momente.length ? momente.map(m => (
      <article key={m.id} className="moment"><p className="wann">{m.zeit}</p><h3>{m.titel}</h3><Text>{m.text}</Text><p className="belege">Erzählt von {m.erzaehlt_von}</p></article>
    )) : (
      <div className="zwei">
        <p className="gross">Hier steht noch nichts, weil wir nichts erfinden. Diese Seite füllt sich mit dem, was Leute aus den zehn Orten erzählen.</p>
        <div><h3>Fünf Fragen zum Anfangen</h3><ul className="fragen">{FRAGEN.map(f => <li key={f}>{f}</li>)}</ul><p><a href="#mitmachen">So kommt Ihre Geschichte in die Chronik</a></p></div>
      </div>
    )}
  </section>
)

const WOERTER = [
  ['Bauer', 'besaß einen ganzen Hof, in Altbayern die größte Hofklasse.'],
  ['Halbbauer', 'hatte einen halben Hof, auch Hube genannt.'],
  ['Söldner', 'lebte von einem kleinen Anwesen und meist von einem Handwerk dazu. Mit Soldaten hat das nichts zu tun.'],
  ['Häusler', 'besaß ein Haus, aber kaum Grund.'],
  ['Inwohner', 'wohnte zur Miete auf dem Hof eines anderen und arbeitete oft dort mit.'],
  ['Zertrümmerung', 'hieß es, wenn ein Hof aufgeteilt und stückweise verkauft wurde.'],
]

const Hoefe = () => (
  <section className="innen">
    <div className="kopf"><h2>Zehn Orte, eine Gemeinde</h2><p>So war Obertraubenbach bis Ende 1971 zusammengesetzt.</p></div>
    <dl className="orte">{orte.orte.map(o => (
      <div key={o.name}><dt>{o.name}</dt><dd>{o.text ?? <span className="leise">Noch kein Eintrag.</span>}</dd></div>
    ))}</dl>
    <Belege ids={[...new Set([...orte.quellen, ...orte.orte.flatMap(o => o.quellen ?? [])])]} />
    {hoefe.map(h => (
      <article key={h.id} id={`h-${h.id}`} className="hof">
        <div><h2>{h.name}</h2><Text>{h.text}</Text><Offen>{h.offen}</Offen>
          <div className="fuss"><Status wert={h.status} /><Belege ids={h.quellen} /></div></div>
        <ol className="besitzer">{h.besitzer.map((b, i) => <li key={i}><span>{b.zeit}</span><strong>{b.name}</strong></li>)}</ol>
      </article>
    ))}
    <div className="woerter"><h2>Bauer, Söldner, Häusler</h2><dl>{WOERTER.map(([w, e]) => <div key={w}><dt>{w}</dt><dd>{e}</dd></div>)}</dl></div>
  </section>
)

function Register() {
  const [ort, setOrt] = useState('')
  const [suche, setSuche] = useState('')
  const s = suche.trim().toLowerCase()
  const treffer = namen.personen.filter(p => (!ort || p.ort === ort) && Object.values(p).join(' ').toLowerCase().includes(s))
  const gruppen = Object.entries(Object.groupBy ? Object.groupBy(treffer, p => p.name) : treffer.reduce((a, p) => ({ ...a, [p.name]: [...(a[p.name] ?? []), p] }), {}))
    .sort(([a], [b]) => a.localeCompare(b, 'de'))
  return (
    <section className="register">
      <div className="kopf"><h2>Wer hier lebte</h2><p>{namen.personen.length} Menschen aus Archivverzeichnissen, Ahnenlisten und Familienchroniken.</p>
        <div className="werkzeug">
          <input id="namensuche" type="search" placeholder="Familienname suchen" aria-label="Personen durchsuchen" value={suche} onChange={e => setSuche(e.target.value)} />
          <div className="filter" role="group" aria-label="Nach Ort filtern">
            {['', ...new Set(namen.personen.map(p => p.ort))].map(o => <button key={o} aria-pressed={ort === o} onClick={() => setOrt(o)}>{o || 'Alle Orte'}</button>)}
          </div>
        </div></div>
      {gruppen.length === 0 && <p>Diesen Namen haben wir noch nicht. <a href="#mitmachen">Kennen Sie die Familie?</a></p>}
      <dl className="namen">{gruppen.map(([name, leute]) => (
        <div key={name}><dt>{name}</dt>{leute.map((p, i) => (
          <dd key={i}><strong>{p.vorname}</strong>, {p.ort}{p.stand && `, ${p.stand}`}<br />
            {p.jahr && `${p.jahr}: `}{p.was}{p.hinweis && `. ${p.hinweis}`}
            <a className="nachweis" href={`#q-${p.quelle}`}>{p.signatur ?? 'Quelle'}</a></dd>
        ))}</div>
      ))}</dl>
      <p className="leise">{namen.hinweis}</p>
    </section>
  )
}

const Familien = () => (
  <section className="innen">
    <Register />
    <div className="kopf"><h2>Familienlinien</h2><p>Lebende Personen erscheinen hier nur mit schriftlicher Einwilligung.</p></div>
    {familien.map(f => (
      <article key={f.id} className="familie">
        <h3>{f.name}</h3><Text>{f.text}</Text>
        {f.linie && <ol className="linie">{f.linie.map((g, i) => (
          <li key={i}>
            <strong>{g.person}</strong>{g.geborene && <span>geborene {g.geborene}</span>}
            {g.partner && <span>heiratet {g.heirat} {g.partner}</span>}
            {g.notiz && <span className="leise">{g.notiz}</span>}
          </li>
        ))}</ol>}
        <Offen>{f.offen}</Offen>
        <div className="fuss"><Status wert={f.status} /><Belege ids={f.quellen} /></div>
      </article>
    ))}
    <p className="gross">Hat Ihre Familie auch eine Chronik oder einen Stammbaum? Dann fehlt sie hier noch.</p>
  </section>
)

const Soldaten = ({ liste }) => (
  <dl className="namen">{liste.map((p, i) => (
    <div key={i}><dt>{p.vorname} {p.name}</dt><dd>{p.ort}<br />{p.text}{p.beleg && <a className="nachweis" href={`#q-${p.quelle}`}>{p.beleg}</a>}{!p.beleg && <a className="nachweis" href={`#q-${p.quelle}`}>Quelle</a>}</dd></div>
  ))}</dl>
)
const Gefallene = () => (
  <section className="innen">
    <div className="kopf"><h2>Im Ersten Weltkrieg geblieben</h2><p>{gefallene.gefallen.length} Tote sind aus Obertraubenbach, Nanzing, Wulting und Hötzing bekannt. Das Datum in den Verlustlisten ist der Tag der Meldung, gestorben sind die Männer oft Wochen oder Monate früher.</p></div>
    <Soldaten liste={gefallene.gefallen} />
    <div className="woerter"><h2>Vermisst</h2><p>Von diesen Männern nennen die Listen kein weiteres Schicksal.</p></div>
    <Soldaten liste={gefallene.vermisst} />
    <div className="woerter"><h2>Verwundet oder gefangen</h2>
      <ul className="heimkehr">{gefallene.zurueck.map((p, i) => <li key={i}><strong>{p.vorname} {p.name}</strong>, {p.ort}, {p.text}</li>)}</ul></div>
    <Belege ids={['verlustlisten', 'stammrolle', 'denkmal-utb', 'chronik-goetz']} />
    <div className="woerter"><h2>Zweiter Weltkrieg</h2>
      <p>Zwei Brüder aus Obertraubenbach sind aus einer Familienchronik bekannt.</p></div>
    <Soldaten liste={gefallene.zweiter} />
    <div className="woerter">
      <p>Auf dem Denkmal in Untertraubenbach stehen weitere Tote und Vermisste von 1939 bis 1945, aber ohne Heimatdorf. Deshalb können wir sie noch nicht zuordnen. Die Namen stehen in der <a href={quelleNach['denkmal-utb'].link}>Abschrift des Denkmalprojekts</a>.</p>
      <p>Haben Sie ein Sterbebild, einen Feldpostbrief oder ein Foto? <a href="#mitmachen">Dann helfen Sie uns bitte weiter.</a></p></div>
  </section>
)

const Quellen = () => (
  <section className="innen">
    <div className="kopf"><h2>Woher wir das wissen</h2></div>
    <dl className="legende">{Object.entries(STATUS).map(([s, t]) => <div key={s}><dt><Status wert={s} /></dt><dd>{t}</dd></div>)}</dl>
    <ul className="quellen">{quellen.ausgewertet.map(q => {
      const n = ereignisse.filter(e => e.quellen.includes(q.id)).length
      const pers = [...namen.personen, ...Object.values(gefallene).flat()].filter(p => p.quelle === q.id).length
      return (
        <li key={q.id} id={`q-${q.id}`}>{q.link ? <a href={q.link}>{q.titel}</a> : <strong>{q.titel}</strong>}
          <span>{q.art}{q.abgerufen && `, abgerufen am ${q.abgerufen}`}{n > 0 && `, genannt bei ${n} ${n === 1 ? 'Ereignis' : 'Ereignissen'}`}{pers > 0 && `, genannt bei ${pers} ${pers === 1 ? 'Person' : 'Personen'}`}</span>{q.hinweis && <span>{q.hinweis}</span>}</li>
      )
    })}</ul>
    <h2>Als Nächstes nachschlagen</h2>
    <ul className="quellen">{quellen.offen.map(q => <li key={q.titel}><strong>{q.titel}</strong><span>{q.warum}</span></li>)}</ul>
  </section>
)

const Mitmachen = () => (
  <section className="innen">
    <div className="kopf"><h2>Mitmachen</h2></div>
    <div className="zwei">
      <div>
        <p className="gross">Alte Fotos, Übergabeverträge, Vereinsbücher, Sterbebilder oder einfach eine Erinnerung: Alles hilft.</p>
        <p>Ansprechpartner ist <strong>{seite.kontakt_name}</strong>{seite.kontakt_email && <>, <a href={`mailto:${seite.kontakt_email}`}>{seite.kontakt_email}</a></>}. Sie bekommen den Eintrag zu sehen, bevor er erscheint.</p>
        <p>Einen Fehler oder eine bessere Quelle können Sie auch <a href={seite.meldung}>öffentlich auf GitHub melden</a>, bitte ohne Angaben über Lebende.</p>
      </div>
      <div><h3>Darauf achten wir</h3><ul className="fragen">
        <li>Über lebende Menschen steht hier nichts ohne deren schriftliche Einwilligung. Ausnahme: Familiennamen, die schon öffentlich mit einem Hof verbunden sind, etwa auf dessen Website.</li>
        <li>Bei Verstorbenen richten wir uns nach den Fristen der Standesämter: Geburten nach 110, Ehen nach 80, Sterbefälle nach 30 Jahren.</li>
        <li>Fotos zeigen wir nur, wenn die Rechte geklärt sind.</li>
        <li>Fehler korrigieren wir. Bitte melden Sie sie.</li>
      </ul></div>
    </div>
  </section>
)

const Impressum = () => (
  <section className="innen impressum">
    <div className="kopf"><h2>Impressum</h2></div>
    <p>{seite.kontakt_name}<br />{seite.strasse}<br />{seite.ort}<br /><a href={`mailto:${seite.kontakt_email}`}>{seite.kontakt_email}</a></p>
    <p>Verantwortlich für den Inhalt: {seite.kontakt_name}, Anschrift wie oben. Diese Seite ist ein privates Heimatprojekt ohne Werbung und ohne Verkauf.</p>
    <h3>Texte weiterverwenden</h3>
    <p>Die Texte dieser Chronik stehen unter der Lizenz <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.de">CC BY-SA 4.0</a>. Sie dürfen sie nutzen und verändern, wenn Sie „Chronik Obertraubenbach“ als Quelle nennen und das Ergebnis unter derselben Lizenz weitergeben.</p>
    <h3>Datenschutz</h3>
    <p>Verantwortlich ist {seite.kontakt_name}, Anschrift wie oben. Diese Seite setzt keine Cookies, zählt keine Besucher und lädt nichts von fremden Servern nach. Auch die Schriften liegen bei uns.</p>
    <p>Die Seite liegt bei GitHub Pages (GitHub Inc., USA). Beim Aufruf verarbeitet GitHub technisch notwendige Daten wie Ihre IP-Adresse, um die Seite auszuliefern und vor Angriffen zu schützen. Grundlage ist unser berechtigtes Interesse an einer sicheren Website (Art. 6 Abs. 1 f DSGVO). Mehr dazu in der <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement">Datenschutzerklärung von GitHub</a>.</p>
    <p>Wenn Sie uns schreiben, nutzen wir Ihre Angaben nur, um zu antworten und Ihren Beitrag zu bearbeiten.</p>
    <p>Sie können Auskunft, Berichtigung oder Löschung Ihrer Daten verlangen und der Verarbeitung widersprechen. Eine E-Mail genügt. Beschweren können Sie sich beim Bayerischen Landesamt für Datenschutzaufsicht.</p>
  </section>
)

const ANSICHT = { impressum: Impressum, chronik: Chronik, momente: Momente, hoefe: Hoefe, familien: Familien, gefallene: Gefallene, quellen: Quellen, mitmachen: Mitmachen }
function ziel() {
  const h = decodeURIComponent(location.hash.slice(1))
  if (h.startsWith('q-')) return ['quellen', h]
  if (h.startsWith('h-')) return ['hoefe', h]
  if (h.startsWith('e-')) return ['chronik', h]
  return [ANSICHT[h] ? h : 'chronik', ANSICHT[h] ? 'inhalt' : null]
}

export default function App() {
  const [[aktiv, anker], setZiel] = useState(ziel)
  useEffect(() => {
    const f = () => setZiel(ziel())
    addEventListener('hashchange', f)
    return () => removeEventListener('hashchange', f)
  }, [])
  useEffect(() => { if (anker) document.getElementById(anker)?.scrollIntoView() }, [aktiv, anker])
  const Ansicht = ANSICHT[aktiv]
  return (
    <>
      <header>
        <div className="titel"><h1>Chronik der alten Gemeinde Obertraubenbach</h1>
          <p>Zehn Orte zwischen Cham und Roding, eigenständig von 1818 bis Ende 1971. Jede Angabe mit Quelle.</p></div>
        <Landschaft />
      </header>
      <nav id="inhalt" aria-label="Bereiche"><div>{SEITEN.map(([id, name]) => <a key={id} href={`#${id}`} aria-current={aktiv === id ? 'page' : undefined}>{name}</a>)}</div></nav>
      <main><Ansicht /></main>
      <footer><div className="innen"><p>Chronik Obertraubenbach, ein Heimatprojekt. Stand: Dezember 2026.</p><p><a href="#impressum">Impressum und Datenschutz</a></p><p>Das Titelbild ist frei gezeichnet und zeigt keine historische Ansicht.</p></div></footer>
    </>
  )
}
