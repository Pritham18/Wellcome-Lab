'use client'

import { useRef, useState } from 'react'
import { X, ZoomIn } from 'lucide-react'

export function Avatar({ name, photo }) {
  const [failed, setFailed] = useState(false)
  const words = name.split(',')[0].split(' ')
  const initials = words[0][0] + words.at(-1)[0]
  const src = failed && initials === 'CC' ? '/images/news/dr-chen-birmingham-2026.jpeg' : photo
  return (
    <div aria-hidden="true" className="avatar">
      {initials}
      {(!failed || initials === 'CC') && (
        <img
          className="portrait loaded"
          src={src}
          loading="lazy"
          referrerPolicy="no-referrer"
          alt=""
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}
export function Partner({ partner, index }) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  return (
    <a
      className={'partner' + (loaded ? ' with-logo' : '')}
      title={partner.name}
      aria-label={partner.name}
      target="_blank"
      rel="noopener noreferrer"
      href={partner.url}
    >
      <span>{partner.name}</span>
      {!failed && (
        <img
          className={'partner-art part-' + index}
          src={partner.logo}
          alt={partner.name}
          loading="lazy"
          ref={(el) => {
            if (el?.complete && el.naturalWidth) setLoaded(true)
          }}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
    </a>
  )
}
export function LetterPortrait() {
  const [failed, setFailed] = useState(false)
  return (
    <img
      className="director"
      src={
        failed
          ? '/images/news/dr-chen-birmingham-2026.jpeg'
          : 'https://customer-assets.emergentagent.com/job_empower-research/artifacts/2alyqhm7_Chien-fei%20Chen%20.jpeg'
      }
      onError={() => setFailed(true)}
      alt="Dr. Chien-fei Chen"
    />
  )
}
export function ZoomImage({ src, alt }) {
  const viewer = useRef()
  return (
    <>
      <button
        type="button"
        className="image-btn"
        aria-label={'Enlarge image: ' + alt}
        onClick={() => viewer.current.showModal()}
      >
        <img src={src} alt={alt} loading="lazy" />
        <ZoomIn size={19} />
      </button>
      <dialog
        className="viewer"
        aria-label="Image viewer"
        ref={viewer}
        onClick={(e) => {
          if (e.target === viewer.current) viewer.current.close()
        }}
      >
        <button
          type="button"
          className="icon"
          aria-label="Close image"
          onClick={() => viewer.current.close()}
        >
          <X size={22} />
        </button>
        <img src={src} alt={alt} loading="lazy" />
      </dialog>
    </>
  )
}
