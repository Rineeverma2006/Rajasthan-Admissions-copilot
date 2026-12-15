export default function AssistantOrb({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`assistant-orb-scene ${compact ? 'assistant-orb-scene--compact' : ''}`} aria-hidden="true">
      <div className="assistant-orb-halo" />
      <div className="assistant-orb-orbit assistant-orb-orbit--one" />
      <div className="assistant-orb-orbit assistant-orb-orbit--two" />
      <div className="assistant-orb">
        <span className="assistant-orb-core" />
        <span className="assistant-orb-flow assistant-orb-flow--one" />
        <span className="assistant-orb-flow assistant-orb-flow--two" />
        <span className="assistant-orb-glint" />
      </div>
      <div className="assistant-orb-wave assistant-orb-wave--one" />
      <div className="assistant-orb-wave assistant-orb-wave--two" />
    </div>
  )
}
