import { describe, expect, it } from 'vitest'
import { careers, hasPrereqs, plans } from './careers'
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

  it('pertenece a una carrera que lo lista', () => {
    expect(careers.find((c) => c.id === plan.career)?.plans).toContain(plan)
  })

  it('no repite un requisito de graduación', () => {
    const ids = plan.graduation.map((g) => g.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('pide la extensión universitaria (es igual en todas las carreras)', () => {
    expect(plan.graduation.map((g) => g.id)).toContain('extension')
  })

  it('no repite un prerrequisito como confirmado y dudoso a la vez', () => {
    for (const s of plan.subjects) {
      const dup = (s.uncertainPrereqs ?? []).filter((p) => s.prereqs.includes(p))
      expect(dup, s.id).toEqual([])
    }
  })
})

describe('Plan 2008', () => {
  const plan = plans['iin-2008']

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
  const plan = plans['iin-2026']

  it('tiene 54 materias (incluidos el Anteproyecto y el Trabajo de Grado)', () => {
    expect(plan.subjects).toHaveLength(54)
  })

  it('el Trabajo de Grado es materia de 10mo, requiere el Anteproyecto y no figura como requisito extra', () => {
    const tg = plan.subjects.find((s) => s.id === 'tg')
    expect(tg?.semester).toBe(10)
    expect(tg?.prereqs).toEqual(['antep'])
    expect(plan.graduation.map((g) => g.id)).toEqual(['pasantia', 'extension'])
  })

  it('usa los prerrequisitos oficiales, sin dudosos', () => {
    expect(plan.subjects.filter((s) => s.uncertainPrereqs?.length)).toHaveLength(0)
    expect(plan.warning).toBeUndefined()
  })

  it('el Anteproyecto pide 206 créditos', () => {
    expect(plan.subjects.find((s) => s.id === 'antep')?.minCredits).toBe(206)
  })

  it('tiene 4 electivas y 2 optativas', () => {
    expect(plan.subjects.filter((s) => s.kind === 'electiva')).toHaveLength(4)
    expect(plan.subjects.filter((s) => s.kind === 'optativa')).toHaveLength(2)
  })
})

describe('carreras', () => {
  it('son las 13 de la FP, con siglas únicas', () => {
    expect(careers.map((c) => c.id).sort()).toEqual(
      ['IAE', 'ICM', 'IEK', 'IEL', 'IEN', 'IIN', 'IMK', 'ISP', 'LCA', 'LCI', 'LCIK', 'LEL', 'LGH'].sort(),
    )
  })

  it('los ids de plan son únicos entre todas las carreras', () => {
    const ids = careers.flatMap((c) => c.plans.map((p) => p.id))
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('las licenciaturas son las L…', () => {
    for (const c of careers) expect(c.degree, c.id).toBe(c.id.startsWith('L') ? 'licenciado' : 'ingeniero')
  })

  it('en un mismo año, o hay un solo plan o todos tienen énfasis', () => {
    for (const c of careers) {
      const years = new Map<string, Plan[]>()
      for (const p of c.plans) years.set(p.year, [...(years.get(p.year) ?? []), p])
      for (const list of years.values()) if (list.length > 1) for (const p of list) expect(p.track, p.id).toBeDefined()
    }
  })

  it('los planes sin prerrequisitos avisan que los datos son incompletos', () => {
    for (const p of Object.values(plans)) if (!hasPrereqs(p)) expect(p.warning, p.id).toBeTruthy()
  })

  // Cantidades de docs/<SIGLA>/malla-curricular.md. En los planes 2026 el Trabajo de Grado cuenta como materia.
  it.each([
    ['iel-2026', 58, 326 - 11 - 1],
    ['iel-2008', 62, 0],
    ['isp-2026', 55, 294 - 11 - 1],
    ['isp-2009', 59, 0],
    ['iin-2026', 54, 291 - 11 - 1],
    ['imk-2026', 54, 282 - 8 - 1],
    ['imk-2008', 68, 321],
    ['lcik-2026', 40, 214 - 8 - 1],
    ['lcik-2009-asi', 40, 0],
    ['lcik-2009-pc', 40, 0],
    ['iek-2026-ci', 56, 0],
    ['iek-2026-em', 56, 0],
    ['iek-2026-mec', 56, 0],
    ['iek-2026-ti', 56, 0],
    ['iek-2009-ci', 58, 0],
    ['iek-2009-em', 58, 0],
    ['iek-2009-mec', 59, 0],
    ['iek-2009-ti', 58, 0],
    ['iae-2012', 62, 0],
    ['icm-vigente', 48, 0],
    ['ien-vigente', 61, 0],
    ['lel-2008', 44, 0],
    ['lca-vigente', 40, 0],
    ['lci-2008', 46, 0],
    ['lgh-2008-gas', 42, 0],
    ['lgh-2008-hot', 42, 0],
    ['lgh-2008-tur', 42, 0],
  ])('%s tiene %i materias y %i créditos', (id, count, total) => {
    const plan = plans[id]
    expect(plan.subjects).toHaveLength(count)
    expect(plan.subjects.reduce((n, s) => n + (s.credits ?? 0), 0)).toBe(total)
  })
})
