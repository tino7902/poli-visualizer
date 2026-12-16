import type { Topic } from './types'

/**
 * A quién le sirve una frase: por defecto, a todos.
 * - `only`/`not`: siglas de carreras.
 * - `needs`: temas que el plan tiene que tener (`necesita:`).
 * - `passed`: materias aprobadas (`aprobó:`); cada grupo es una lista de alternativas y alcanza con una.
 * - `tracks`: énfasis en los que sale (`énfasis:`), con alternativas.
 */
export type Phrase =
  string | { text: string; only?: string[]; not?: string[]; needs?: Topic[]; passed?: string[][]; tracks?: string[] }

export type Range = { min: number; max: number; phrases: Phrase[] }

/** Cómo se escribe cada tema en el .md (sin tildes ni mayúsculas). */
const TOPIC_NAMES: Record<string, Topic> = { calculo: 'calculo', tesis: 'tesis', analitica: 'analitica' }

const plain = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()

const RANGE_RE = /^##\s+(\d+)\s*(?:[–-]\s*(\d+))?\s*%\s*$/
const ITEM_RE = /^- \[([ xX])\]\s+(.+)$/
const TAG_RE = /\s*`([^`:]+):\s*([^`]+)`\s*$/

/**
 * Lee el banco de frases (docs/frases.md): `##` rango de %, `###` a quién le sale,
 * `- [x]` frase activa (las `- [ ]` son propuestas y se ignoran).
 * Tira un error con el número de línea si algo no se entiende.
 */
export function parsePhraseBank(
  md: string,
  siglas: readonly string[],
  { includeProposals = false }: { includeProposals?: boolean } = {},
): Range[] {
  const ranges: Range[] = []
  let range: Range | null = null
  let audience: { only?: string[]; not?: string[] } | null = null

  md.split('\n').forEach((raw, i) => {
    const line = raw.trim()
    const fail = (msg: string): never => {
      throw new Error(`docs/frases.md, línea ${i + 1}: ${msg} ("${line}")`)
    }
    const parseSiglas = (list: string) => {
      const out = list.split(',').map((s) => s.trim())
      for (const s of out) if (!siglas.includes(s)) fail(`no existe la carrera "${s}"`)
      return out
    }

    if (line.startsWith('## ')) {
      const m = RANGE_RE.exec(line)
      audience = null
      if (!m) {
        range = null // otra sección (p. ej. las instrucciones)
        return
      }
      const min = Number(m[1])
      const max = m[2] === undefined ? min : Number(m[2])
      if (min > max || max > 100) fail('rango inválido')
      range = { min, max, phrases: [] }
      ranges.push(range)
    } else if (line.startsWith('### ')) {
      if (!range) return
      const who = line.slice(4).trim()
      const p = plain(who)
      if (p === 'todas las carreras') audience = {}
      else if (p.startsWith('todas menos ')) audience = { not: parseSiglas(who.slice('todas menos '.length)) }
      else audience = { only: parseSiglas(who) }
    } else {
      const m = ITEM_RE.exec(line)
      if (!m || (m[1] === ' ' && !includeProposals)) return
      if (!range) fail('la frase no está dentro de un rango ("## 0–9 %")')
      if (!audience) fail('falta a quién le sale ("### Todas las carreras" o "### IIN, LCIK")')

      let text = m[2]
      const needs: Topic[] = []
      const passed: string[][] = []
      const tracks: string[] = []
      for (let t = TAG_RE.exec(text); t; t = TAG_RE.exec(text)) {
        const key = plain(t[1])
        const alts = t[2].split('/').map((a) => a.trim())
        if (key === 'necesita') {
          const topic = TOPIC_NAMES[plain(t[2])]
          if (!topic) fail(`no existe el tema "${t[2].trim()}" (hay: cálculo, tesis, analítica)`)
          needs.unshift(topic)
        } else if (key === 'aprobo') passed.unshift(alts)
        else if (key === 'enfasis') tracks.unshift(...alts)
        else fail(`la condición "${t[1]}" no existe (hay: necesita, aprobó, énfasis)`)
        text = text.slice(0, t.index)
      }
      text = text.trim()
      const phrase = {
        text,
        ...audience!,
        ...(needs.length ? { needs } : {}),
        ...(passed.length ? { passed } : {}),
        ...(tracks.length ? { tracks } : {}),
      }
      range!.phrases.push(Object.keys(phrase).length === 1 ? text : phrase)
    }
  })
  return ranges
}
