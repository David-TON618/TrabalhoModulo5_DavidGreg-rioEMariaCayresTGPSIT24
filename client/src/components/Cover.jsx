import { useState } from 'react'
import { slug, hueOf } from '../utils/coverHelpers'

const EXTS = ['jpg', 'png', 'jpeg', 'webp']

function Cover({ name, image }) {
  const [attempt, setAttempt] = useState(0)

  const hue = hueOf(name)

  const candidates = [
    ...(image ? [image] : []),
    ...EXTS.map((ext) => `/covers/${slug(name)}.${ext}`)
  ]

  const src = candidates[attempt] ?? null

  return (
    <div
      className="cover"
      style={{
        '--h1': hue,
        '--h2': (hue + 65) % 360
      }}
    >
      <div className="disc" aria-hidden="true" />

      <div className="art">
        <span>{name.charAt(0)}</span>

        {src && (
          <img
            key={src}
            src={src}
            alt={`Cover of ${name}`}
            onError={() => setAttempt((previous) => previous + 1)}
          />
        )}
      </div>
    </div>
  )
}

export default Cover