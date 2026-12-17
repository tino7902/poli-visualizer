import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { careerOf, plans } from './data/careers'
import { approve, toggleSemester, unapprove } from './lib/progress'
import { loadSaved, storeSaved, type Saved } from './lib/storage'

/** Cuánto dura el resaltado de las materias que se marcaron/desmarcaron solas. */
const FLASH_MS = 700

export function useProgress() {
  const [saved, setSaved] = useState<Saved>(() => loadSaved(plans))
  const [flash, setFlash] = useState<ReadonlySet<string>>(new Set())
  const flashTimer = useRef<number | undefined>(undefined)

  useEffect(() => storeSaved(saved), [saved])

  const planId = saved.plan
  const plan = planId ? plans[planId] : null
  const career = plan ? careerOf(plan) : null
  const approved = useMemo(() => new Set(planId ? (saved.approved[planId] ?? []) : []), [saved, planId])
  const graduation = useMemo(() => new Set(planId ? (saved.graduation[planId] ?? []) : []), [saved, planId])
  /** Con firma y todavía no aprobadas (al aprobar el final dejan de contar). */
  const signed = useMemo(
    () => new Set((planId ? (saved.signed[planId] ?? []) : []).filter((id) => !approved.has(id))),
    [saved, planId, approved],
  )
  const signedAnswered = !!planId && saved.signed[planId] !== undefined

  const setPlan = useCallback((id: string | null) => setSaved((s) => ({ ...s, plan: id })), [])

  /** Aplica un cambio sobre las aprobadas y resalta las que cambiaron además de `except`. */
  const update = useCallback(
    (next: Set<string>, except: Iterable<string>) => {
      if (!planId) return
      const changed = new Set<string>()
      for (const id of next) if (!approved.has(id)) changed.add(id)
      for (const id of approved) if (!next.has(id)) changed.add(id)
      for (const id of except) changed.delete(id)
      setSaved((s) => ({ ...s, approved: { ...s.approved, [planId]: [...next] } }))
      window.clearTimeout(flashTimer.current)
      setFlash(changed)
      flashTimer.current = window.setTimeout(() => setFlash(new Set()), FLASH_MS)
    },
    [planId, approved],
  )

  const toggleSubject = useCallback(
    (id: string) => {
      if (!plan) return
      update(approved.has(id) ? unapprove(plan, approved, id) : approve(plan, approved, id), [id])
    },
    [plan, approved, update],
  )

  const setSubject = useCallback(
    (id: string, value: boolean) => {
      if (!plan || approved.has(id) === value) return
      toggleSubject(id)
    },
    [plan, approved, toggleSubject],
  )

  const toggleSem = useCallback(
    (n: number) => {
      if (!plan) return
      const own = plan.subjects.filter((s) => s.semester === n).map((s) => s.id)
      update(toggleSemester(plan, approved, n), own)
    },
    [plan, approved, update],
  )

  const toggleGraduation = useCallback(
    (id: string) => {
      if (!planId) return
      setSaved((s) => {
        const cur = new Set(s.graduation[planId] ?? [])
        if (cur.has(id)) cur.delete(id)
        else cur.add(id)
        return { ...s, graduation: { ...s.graduation, [planId]: [...cur] } }
      })
    },
    [planId],
  )

  const setSigned = useCallback(
    (ids: Iterable<string>) => {
      if (!planId) return
      setSaved((s) => ({ ...s, signed: { ...s.signed, [planId]: [...ids] } }))
    },
    [planId],
  )

  const reset = useCallback(() => {
    if (!planId) return
    setSaved((s) => {
      const signed = { ...s.signed }
      delete signed[planId]
      return {
        ...s,
        approved: { ...s.approved, [planId]: [] },
        graduation: { ...s.graduation, [planId]: [] },
        signed,
      }
    })
  }, [planId])

  const savedCount = useCallback((id: string) => saved.approved[id]?.length ?? 0, [saved])

  return {
    plan,
    career,
    approved,
    graduation,
    signed,
    signedAnswered,
    setSigned,
    flash,
    setPlan,
    toggleSubject,
    setSubject,
    toggleSem,
    toggleGraduation,
    reset,
    savedCount,
  }
}
