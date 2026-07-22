import { useState } from 'react'
import { engagementModels } from '../data/content.js'
import './EngagementModels.css'

/**
 * EngagementModels — interactive selector. Choose a model to read what it means.
 * This is the React variant's richer take on the HTML version's static list.
 */
export default function EngagementModels() {
  const [active, setActive] = useState(0)
  return (
    <div className="engagement">
      <ul className="engagement__list" role="tablist" aria-label="Engagement models">
        {engagementModels.map((m, i) => (
          <li key={m.name} role="presentation">
            <button
              role="tab"
              aria-selected={i === active}
              className={i === active ? 'is-active' : ''}
              onClick={() => setActive(i)}
            >
              {m.name}
            </button>
          </li>
        ))}
      </ul>
      <div className="engagement__detail" role="tabpanel">
        <h3>{engagementModels[active].name}</h3>
        <p>{engagementModels[active].desc}</p>
      </div>
    </div>
  )
}
