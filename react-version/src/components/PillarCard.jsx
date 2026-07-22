import './PillarCard.css'

/** PillarCard — one capability. `expanded` shows the longer detail copy. */
export default function PillarCard({ pillar, expanded = false }) {
  return (
    <article className={`pillar-card ${expanded ? 'pillar-card--expanded' : ''}`}>
      <div className="pillar-card__icon" data-icon={pillar.key} aria-hidden="true" />
      <h3>{pillar.title}</h3>
      <p>{expanded ? pillar.detail : pillar.body}</p>
    </article>
  )
}
