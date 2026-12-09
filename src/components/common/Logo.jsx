import { useState } from 'react'
import { assetUrl } from '../../utils/assets.js'

export default function Logo({ tone = 'dark', className = '' }) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <span className={`brand-logo brand-logo--${tone} ${className}`.trim()}>
      {!imageFailed ? (
        <img
          className="brand-logo__image"
          src={assetUrl('images/logo/elvaro-primary-gold-black.png')}
          alt="ÉLVARO"
          onError={() => setImageFailed(true)}
          decoding="async"
        />
      ) : (
        <span className="brand-logo__fallback" aria-label="ÉLVARO">
          <span className="brand-logo__fallback-name">ÉLVARO</span>
          <span className="brand-logo__fallback-tagline">ELEVATE YOUR EVERYDAY.</span>
        </span>
      )}
    </span>
  )
}
