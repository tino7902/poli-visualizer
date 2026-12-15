import { describe, expect, it } from 'vitest'
import { plan2008 } from '../data/careers/iin-2008'
import { plans } from '../data/careers'
import { plan2026 } from '../data/careers/iin-2026'
import {
  ancestors,
  approve,
  credits,
  descendants,
  enabled,
  isEnabled,
  percent,
  semesterStatus,
  stats,
  toggleSemester,
  unapprove,
  unlocks,
} from './progress'

const sorted = (s: Iterable<string>) => [...s].sort()

describe('ancestors / descendants', () => {
  it('devuelve los prerrequisitos transitivos de LP II (2008)', () => {
    expect(sorted(ancestors(plan2008, '3.3'))).toEqual(['1.2', '1.3', '2.3', '2.4'])
  })

  it('devuelve las correlativas transitivas de LP II (2008)', () => {
    expect(sorted(descendants(plan2008, '3.3'))).toEqual(
      sorted(['5.4', '5.5', '6.3', '6.4', '6.5', '7.4', '8.3', '8.4', '10.3']),
    )
  })

  it('no incluye la materia misma', () => {
    expect(ancestors(plan2008, '3.3').has('3.3')).toBe(false)
    expect(descendants(plan2008, '3.3').has('3.3')).toBe(false)
  })

  it('ignora los prerrequisitos dudosos salvo que se pidan', () => {
    // IEK: Redes y Protocolos pide Electrónica Digital II y, quizás, Convertidores de Potencia.
    const plan = plans['iek-2026-ci']
    const redes = 'redes-y-protocolos-de-comunicacion'
    const conv = 'convertidores-de-potencia'
    expect(ancestors(plan, redes).has(conv)).toBe(false)
    expect(ancestors(plan, redes, { includeUncertain: true }).has(conv)).toBe(true)
    expect(descendants(plan, conv).has(redes)).toBe(false)
    expect(descendants(plan, conv, { includeUncertain: true }).has(redes)).toBe(true)
  })

  it('unlocks devuelve solo las correlativas directas', () => {
    expect(sorted(unlocks(plan2008, '3.3'))).toEqual(['5.4', '5.5', '6.3', '6.4'])
  })
})

describe('approve / unapprove', () => {
  it('al aprobar AED III también aprueba AED II, LP I, AED I y Mate Discreta', () => {
    const next = approve(plan2008, new Set(), '3.4')
    expect(sorted(next)).toEqual(['1.2', '1.3', '2.3', '2.4', '3.4'])
  })

  it('al desaprobar AED I caen todas las aprobadas que dependen de ella', () => {
    const withAed3 = approve(plan2008, new Set(['1.1', '2.1']), '3.4')
    const next = unapprove(plan2008, withAed3, '1.3')
    expect(sorted(next)).toEqual(['1.1', '1.2', '2.1'])
  })

  it('no modifica el set original', () => {
    const original = new Set(['1.1'])
    approve(plan2008, original, '2.1')
    unapprove(plan2008, original, '1.1')
    expect(sorted(original)).toEqual(['1.1'])
  })

  it('no auto-marca nada por umbral de créditos (electivas)', () => {
    expect(sorted(approve(plan2008, new Set(), '10.1'))).toEqual(['10.1'])
  })
})

describe('semestres', () => {
  it('toggleSemester marca un semestre incompleto entero, con sus prerrequisitos', () => {
    const next = toggleSemester(plan2008, new Set(), 2)
    expect(sorted(next)).toEqual(sorted(['1.1', '1.2', '1.3', '1.4', '2.1', '2.2', '2.3', '2.4', '2.5', '2.6']))
  })

  it('toggleSemester desmarca un semestre completo, con sus correlativas', () => {
    let full = new Set<string>()
    for (const n of [1, 2, 3]) full = toggleSemester(plan2008, full, n)
    const next = toggleSemester(plan2008, full, 1)
    // Solo sobreviven las que no dependen de nada del 1.er semestre: Inglés y Contabilidad.
    expect(sorted(next)).toEqual(['2.6', '3.6'])
  })

  it('semesterStatus distingue ninguno / parcial / completo', () => {
    expect(semesterStatus(plan2008, new Set(), 1)).toBe('none')
    expect(semesterStatus(plan2008, new Set(['1.1']), 1)).toBe('partial')
    expect(semesterStatus(plan2008, toggleSemester(plan2008, new Set(), 1), 1)).toBe('full')
  })
})

describe('percent / credits', () => {
  it('es 0 sin materias y 100 con todas', () => {
    expect(percent(plan2008, new Set())).toBe(0)
    expect(percent(plan2008, new Set(plan2008.subjects.map((s) => s.id)))).toBe(100)
  })

  it('redondea para abajo: 51 de 52 es 98 %, no 99 %', () => {
    const all = plan2008.subjects.map((s) => s.id)
    expect(percent(plan2008, new Set(all.slice(1)))).toBe(98)
  })

  it('ignora ids que no son del plan', () => {
    expect(percent(plan2008, new Set(['basura']))).toBe(0)
  })

  it('suma créditos del 2008 (AED I vale 9)', () => {
    expect(credits(plan2008, new Set(['1.3', '1.5']))).toBe(13)
  })

  it('suma créditos del 2026 (Fundamentos de Mecánica vale 6)', () => {
    expect(credits(plan2026, new Set(['aed1', 'mec']))).toBe(11)
  })
})

describe('enabled', () => {
  it('al principio solo están habilitadas las materias sin prerrequisitos ni umbral', () => {
    const ids = enabled(plan2008, new Set())
    expect(ids.has('1.1')).toBe(true)
    expect(ids.has('3.6')).toBe(true) // Contabilidad no tiene prerrequisitos
    expect(ids.has('2.1')).toBe(false)
    expect(ids.has('7.2')).toBe(false) // Electiva I pide 184 créditos
  })

  it('una aprobada no figura como habilitada', () => {
    expect(isEnabled(plan2008, new Set(['1.1']), '1.1')).toBe(false)
  })

  it('habilita Cálculo I al aprobar Fundamentos de Matemática', () => {
    expect(isEnabled(plan2008, new Set(['1.1']), '2.1')).toBe(true)
  })

  it('habilita las electivas por créditos aprobados', () => {
    const ids = plan2008.subjects.filter((s) => s.semester <= 5).map((s) => s.id)
    const approved = new Set(ids)
    expect(credits(plan2008, approved)).toBeGreaterThanOrEqual(184)
    expect(isEnabled(plan2008, approved, '7.2')).toBe(true)
    expect(isEnabled(plan2008, approved, '8.1')).toBe(false)
  })
})

describe('stats', () => {
  it('resume el progreso', () => {
    const approved = toggleSemester(plan2008, toggleSemester(plan2008, new Set(), 1), 2)
    const st = stats(plan2008, approved, new Set(['pasantia']))
    expect(st.approved).toBe(12)
    expect(st.total).toBe(52)
    expect(st.percent).toBe(23)
    expect(st.credits).toBe(77)
    expect(st.totalCredits).toBe(337)
    expect(st.semesterAverage).toBe(2)
    expect(st.graduationDone).toBe(1)
    expect(st.graduationTotal).toBe(3)
    expect(st.enabled).toBeGreaterThan(0)
  })

  it('semesterAverage suma la fracción aprobada de cada semestre', () => {
    // 1ro a 4to completos + 3 de las 6 de 5to = 4,5
    let approved = new Set<string>()
    for (const n of [1, 2, 3, 4]) approved = toggleSemester(plan2008, approved, n)
    approved = new Set([...approved, '5.1', '5.2', '5.6'])
    expect(stats(plan2008, approved, new Set()).semesterAverage).toBe(4.5)
  })

  it('semesterAverage cuenta materias sueltas de semestres incompletos', () => {
    // 1 de 6 (1ro) + 1 de 5 (7mo) = 0,1666 + 0,2 ≈ 0,4
    expect(stats(plan2008, new Set(['1.1', '7.5']), new Set()).semesterAverage).toBe(0.4)
  })

  it('semesterAverage es 0 sin materias y la cantidad de semestres con todas', () => {
    expect(stats(plan2008, new Set(), new Set()).semesterAverage).toBe(0)
    expect(stats(plan2008, new Set(plan2008.subjects.map((s) => s.id)), new Set()).semesterAverage).toBe(10)
  })
})
