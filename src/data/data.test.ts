import { describe, expect, it } from 'vitest'
import { plans } from './plans'
import type { Plan } from './types'

function byId(plan: Plan) {
  return new Map(plan.subjects.map((s) => [s.id, s]))
}

describe.each(Object.values(plans))('$name', (plan) => {
  it('tiene ids únicos', () => {
    const ids = plan.subjects.map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('solo referencia prerrequisitos que existen', () => {
    const map = byId(plan)
    for (const s of plan.subjects) {
      for (const p of [...s.prereqs, ...(s.uncertainPrereqs ?? [])]) {
        expect(map.has(p), `${s.id} → ${p}`).toBe(true)
      }
    }
  })

  it('sus prerrequisitos están en semestres anteriores (y por lo tanto no hay ciclos)', () => {
    const map = byId(plan)
    for (const s of plan.subjects) {
      for (const p of [...s.prereqs, ...(s.uncertainPrereqs ?? [])]) {
        expect(map.get(p)!.semester, `${s.id} → ${p}`).toBeLessThan(s.semester)
      }
    }
  })

  it('no repite una posición (semestre, fila)', () => {
    const slots = plan.subjects.map((s) => `${s.semester}:${s.row}`)
    expect(new Set(slots).size).toBe(slots.length)
  })

  it('usa grupos conocidos y semestres dentro del plan', () => {
    for (const s of plan.subjects) {
      expect(plan.groups[s.group], s.id).toBeDefined()
      expect(s.semester).toBeGreaterThanOrEqual(1)
      expect(s.semester).toBeLessThanOrEqual(plan.semesters)
    }
  })

  it('no repite un prerrequisito como confirmado y dudoso a la vez', () => {
    for (const s of plan.subjects) {
      const dup = (s.uncertainPrereqs ?? []).filter((p) => s.prereqs.includes(p))
      expect(dup, s.id).toEqual([])
    }
  })
})

describe('Plan 2008', () => {
  const plan = plans['2008']

  it('tiene 52 materias', () => {
    expect(plan.subjects).toHaveLength(52)
  })

  it('suma 337 créditos', () => {
    expect(plan.subjects.reduce((acc, s) => acc + (s.credits ?? 0), 0)).toBe(337)
  })

  it('tiene 7 electivas, 3 optativas y 10 materias anuales', () => {
    expect(plan.subjects.filter((s) => s.kind === 'electiva')).toHaveLength(7)
    expect(plan.subjects.filter((s) => s.kind === 'optativa')).toHaveLength(3)
    expect(plan.subjects.filter((s) => s.annual)).toHaveLength(10)
  })

  it('las anuales de semestre impar se dictan en jul–dic y las de par en feb–jul', () => {
    for (const s of plan.subjects.filter((s) => s.annual)) {
      expect(s.annual, s.id).toBe(s.semester % 2 === 1 ? 'jul-dic' : 'feb-jul')
    }
  })
})

describe('Plan 2026', () => {
  const plan = plans['2026']

  it('tiene 54 materias (incluidos el Anteproyecto y el Trabajo de Grado)', () => {
    expect(plan.subjects).toHaveLength(54)
  })

  it('el Trabajo de Grado es materia de 10mo, requiere el Anteproyecto y no figura como requisito extra', () => {
    const tg = plan.subjects.find((s) => s.id === 'tg')
    expect(tg?.semester).toBe(10)
    expect(tg?.prereqs).toEqual(['antep'])
    expect(plan.graduation.map((g) => g.id)).toEqual(['pasantia', 'extension'])
  })

  it('tiene 4 electivas y 2 optativas', () => {
    expect(plan.subjects.filter((s) => s.kind === 'electiva')).toHaveLength(4)
    expect(plan.subjects.filter((s) => s.kind === 'optativa')).toHaveLength(2)
  })
})
