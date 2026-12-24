import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { lade, wurzel } from './scripts/inhalte.mjs'

const inhalte = {
  name: 'inhalte',
  resolveId: id => (id === 'virtual:inhalte' ? '\0inhalte' : null),
  load(id) {
    if (id !== '\0inhalte') return null
    const { daten, fehler } = lade()
    if (fehler.length) this.error(fehler.join('\n'))
    return `export default ${JSON.stringify(daten)}`
  },
  configureServer(s) {
    s.watcher.add(wurzel)
    s.watcher.on('all', (_, p) => { if (p.startsWith(wurzel)) s.restart() })
  },
}
export default defineConfig({ base: './', plugins: [react(), inhalte], build: { modulePreload: false } })
