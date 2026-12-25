import {
  Background,
  BaseEdge,
  Controls,
  Handle,
  MarkerType,
  Position,
  ReactFlow,
  useReactFlow,
  type Edge,
  type EdgeProps,
  type Node,
  type NodeProps,
} from '@xyflow/react'
import '@xyflow/react/style.css'
import { memo, useEffect, useMemo, type KeyboardEvent } from 'react'
import type { Plan, Subject } from '../data/types'
import type { Palette } from '../theme'
import { ancestors, descendants, enabled as computeEnabled, prereqsOf, subjectById, unlocks } from '../lib/progress'
import { lanePoints, roundedPath } from './edgePath'
import { ANNUAL_LABEL, GROUP_COLORS, ORDINALS } from './theme'

const COL_W = 210
const ROW_H = 92
const NODE_W = 172
const NODE_H = 68
const MOBILE = '(max-width: 767px)'

const positionOf = (s: Subject) => ({ x: (s.semester - 1) * COL_W, y: s.row * ROW_H - 40 })

/** Rol de una materia respecto de la seleccionada. */
type Role = 'selected' | 'pre' | 'pre-far' | 'post' | 'post-far' | 'dim' | 'none'
type Status = 'approved' | 'enabled' | 'locked'

type SubjectNodeData = { subject: Subject; status: Status; role: Role; showCode: boolean }
type SubjectNode = Node<SubjectNodeData, 'subject'>
type HeaderNode = Node<{ label: string }, 'header'>

const ROLE_RING: Partial<Record<Role, string>> = {
  selected: 'ring-4 ring-paper',
  pre: 'ring-[3px] ring-pre',
  'pre-far': 'ring-2 ring-pre/45',
  post: 'ring-[3px] ring-post',
  'post-far': 'ring-2 ring-post/45',
}

const SubjectNodeView = memo(function SubjectNodeView({ data }: NodeProps<SubjectNode>) {
  const { subject, status, role, showCode } = data
  const base =
    status === 'approved'
      ? 'bg-accent text-ink border-accent'
      : status === 'enabled'
        ? 'bg-panel text-paper border-accent shadow-[0_0_0_3px_color-mix(in_srgb,var(--color-accent)_35%,transparent)]'
        : 'bg-panel text-paper/80 border-line'
  // Las bloqueadas quedan atenuadas, salvo cuando forman parte de lo que se está mirando.
  const faded = role === 'dim' ? 'opacity-25' : status === 'locked' && role === 'none' ? 'opacity-45' : ''
  return (
    <div
      className={`relative flex h-[68px] w-[172px] cursor-pointer flex-col justify-between rounded-lg border-2 border-l-[5px] px-2.5 py-1.5 transition-opacity ${base} ${
        ROLE_RING[role] ?? ''
      } ${faded}`}
      style={{
        borderLeftColor: status === 'approved' ? undefined : GROUP_COLORS[subject.group],
        borderLeftStyle: 'solid',
      }}
    >
      <Handle type="target" position={Position.Left} className="!pointer-events-none !opacity-0" />
      {status === 'enabled' && (
        <span className="absolute -top-2 right-2 rounded bg-accent px-1 font-mono text-[9px] leading-[14px] font-bold text-ink uppercase">
          habilitada
        </span>
      )}
      <span className="line-clamp-2 text-[13px] leading-tight font-semibold">{subject.short}</span>
      <span className={`flex gap-1.5 font-mono text-[10px] ${status === 'approved' ? 'text-ink/70' : 'text-mute'}`}>
        {showCode && <span>{subject.id}</span>}
        {subject.annual && <span>· {ANNUAL_LABEL[subject.annual]}</span>}
        {subject.minCredits !== undefined && <span>· {subject.minCredits} cr</span>}
      </span>
      <Handle type="source" position={Position.Right} className="!pointer-events-none !opacity-0" />
    </div>
  )
})

function HeaderNodeView({ data }: NodeProps<HeaderNode>) {
  return <div className="w-[172px] font-display text-lg font-bold text-paper">{data.label}</div>
}

const nodeTypes = { subject: SubjectNodeView, header: HeaderNodeView }

const LANES = { colGap: COL_W - NODE_W, rowGap: ROW_H - NODE_H, nodeH: NODE_H }

/** Flecha que va por los pasillos entre materias en vez de pasar por encima de ellas. */
function LaneEdge({ sourceX, sourceY, targetX, targetY, style, markerEnd }: EdgeProps) {
  const path = roundedPath(lanePoints(sourceX, sourceY, targetX, targetY, LANES))
  return <BaseEdge path={path} style={style} markerEnd={markerEnd} />
}

const edgeTypes = { lane: LaneEdge }

type Props = {
  plan: Plan
  approved: ReadonlySet<string>
  selected: string | null
  onSelect: (id: string | null) => void
  palette: Palette
}

export default function GraphView({ plan, approved, selected, onSelect, palette }: Props) {
  const enabledSet = useMemo(() => computeEnabled(plan, approved), [plan, approved])

  const relation = useMemo(() => {
    if (!selected) return null
    const opts = { includeUncertain: true }
    return {
      pre: new Set(prereqsOf(plan, selected, opts)),
      preFar: ancestors(plan, selected, opts),
      post: new Set(unlocks(plan, selected, opts)),
      postFar: descendants(plan, selected, opts),
    }
  }, [plan, selected])

  const nodes = useMemo<(SubjectNode | HeaderNode)[]>(() => {
    const roleOf = (id: string): Role => {
      if (!relation) return 'none'
      if (id === selected) return 'selected'
      if (relation.pre.has(id)) return 'pre'
      if (relation.post.has(id)) return 'post'
      if (relation.preFar.has(id)) return 'pre-far'
      if (relation.postFar.has(id)) return 'post-far'
      return 'dim'
    }
    const headers: HeaderNode[] = Array.from({ length: plan.semesters }, (_, i) => ({
      id: `h${i + 1}`,
      type: 'header',
      position: { x: i * COL_W, y: 0 },
      data: { label: `${ORDINALS[i + 1]} semestre` },
      selectable: false,
      focusable: false,
    }))
    const subjects: SubjectNode[] = plan.subjects.map((s) => ({
      id: s.id,
      type: 'subject',
      position: positionOf(s),
      data: {
        subject: s,
        status: approved.has(s.id) ? 'approved' : enabledSet.has(s.id) ? 'enabled' : 'locked',
        role: roleOf(s.id),
        showCode: !!plan.showCodes,
      },
      ariaLabel: s.name,
      ariaRole: 'button',
    }))
    return [...headers, ...subjects]
  }, [plan, approved, enabledSet, relation, selected])

  const edges = useMemo<Edge[]>(() => {
    const list: Edge[] = []
    for (const s of plan.subjects) {
      const all = [
        ...s.prereqs.map((p) => ({ p, uncertain: false })),
        ...(s.uncertainPrereqs ?? []).map((p) => ({ p, uncertain: true })),
      ]
      for (const { p, uncertain } of all) {
        // Una arista es "del lado de los prerrequisitos" si llega a la seleccionada o a uno de sus ancestros.
        let color = palette.mute
        let width = 1.5
        let opacity = relation ? 0.15 : 0.45
        if (!relation && approved.has(p)) {
          // Sin selección, las flechas que salen de aprobadas solo se ven si llegan a una habilitada.
          if (!enabledSet.has(s.id)) continue
          color = palette.accent
          width = 2.5
          opacity = 0.9
        }
        if (relation && selected) {
          const towardSelected =
            (s.id === selected || relation.preFar.has(s.id)) && (relation.preFar.has(p) || p === selected)
          const fromSelected = (p === selected || relation.postFar.has(p)) && relation.postFar.has(s.id)
          if (towardSelected) {
            color = palette.pre
            width = s.id === selected ? 3 : 2
            opacity = s.id === selected ? 1 : 0.6
          } else if (fromSelected) {
            color = palette.post
            width = p === selected ? 3 : 2
            opacity = p === selected ? 1 : 0.6
          }
        }
        list.push({
          id: `${p}->${s.id}`,
          source: p,
          target: s.id,
          type: 'lane',
          selectable: false,
          focusable: false,
          zIndex: color === palette.mute ? 0 : 1,
          style: { stroke: color, strokeWidth: width, opacity, strokeDasharray: uncertain ? '6 5' : undefined },
          markerEnd: { type: MarkerType.ArrowClosed, color, width: 14, height: 14 },
        })
      }
    }
    return list
  }, [plan, approved, enabledSet, relation, selected, palette])

  // En pantallas angostas, arrancar mostrando solo los primeros semestres (si no, los nodos quedan diminutos).
  const fitOptions = useMemo(() => {
    if (!window.matchMedia(MOBILE).matches) return { padding: 0.08 }
    return { padding: 0.06, nodes: [{ id: 'h1' }, { id: 'h3' }, ...plan.subjects.filter((s) => s.semester <= 3)] }
  }, [plan])

  const toggle = (id: string) => onSelect(id === selected ? null : id)
  // Con `elementsSelectable={false}`, React Flow no atiende el teclado en las materias.
  const onKeyDown = (e: KeyboardEvent) => {
    const { id } = (e.target as HTMLElement).dataset
    if ((e.key !== 'Enter' && e.key !== ' ') || !id || !subjectById(plan, id)) return
    e.preventDefault()
    toggle(id)
  }

  return (
    <div
      onKeyDown={onKeyDown}
      className="graph relative h-[calc(100dvh-10.5rem)] min-h-[420px] overflow-hidden rounded-2xl border border-line bg-ink/80"
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onNodeClick={(_, n) => n.type === 'subject' && toggle(n.id)}
        onPaneClick={() => onSelect(null)}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        fitView
        fitViewOptions={fitOptions}
        minZoom={0.2}
        maxZoom={1.6}
        proOptions={{ hideAttribution: true }}
      >
        <Background color={palette.line} gap={32} />
        <Controls showInteractive={false} position="top-right" />
        <FocusOnSelect plan={plan} selected={selected} />
      </ReactFlow>
      <Legend />
    </div>
  )
}

/** En mobile, al seleccionar una materia la centra en la parte de arriba (el panel de detalle tapa la de abajo). */
function FocusOnSelect({ plan, selected }: { plan: Plan; selected: string | null }) {
  const rf = useReactFlow()
  useEffect(() => {
    if (!selected || !window.matchMedia(MOBILE).matches) return
    const s = subjectById(plan, selected)
    if (!s) return
    const { x, y } = positionOf(s)
    const zoom = 0.9
    // Centrar un punto debajo del nodo deja el nodo en el cuarto superior de la vista.
    rf.setCenter(x + NODE_W / 2, y + NODE_H / 2 + 160 / zoom, { zoom, duration: 300 })
  }, [plan, selected, rf])
  return null
}

function Legend() {
  return (
    <div className="pointer-events-none absolute bottom-3 left-3 flex flex-wrap gap-x-4 gap-y-1 rounded-lg bg-ink/85 px-3 py-2 font-mono text-[11px] text-mute backdrop-blur">
      <span className="flex items-center gap-1.5">
        <i className="size-2.5 rounded-sm bg-accent" /> aprobada
      </span>
      <span className="flex items-center gap-1.5">
        <i className="size-2.5 rounded-sm border border-accent bg-accent/25" /> habilitada
      </span>
      <span className="flex items-center gap-1.5">
        <i className="size-2.5 rounded-sm border border-mute/50" /> bloqueada
      </span>
      <span className="flex items-center gap-1.5">
        <i className="size-2.5 rounded-sm bg-pre" /> prerrequisitos
      </span>
      <span className="flex items-center gap-1.5">
        <i className="size-2.5 rounded-sm bg-post" /> correlativas
      </span>
      <span className="flex items-center gap-1.5">
        <i className="h-0 w-4 border-t-2 border-dashed border-mute" /> dudoso
      </span>
    </div>
  )
}
