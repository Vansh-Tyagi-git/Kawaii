'use client'

import { Heart } from 'lucide-react'
import { useState } from 'react'

const reactions = [
  {
    title: 'Please think again!🙄',
    subtitle: 'itti jaldi na mat bolo😢',
    image: 'gifs/please thing again.gif',
    alt: 'A tiny animal peeking up with a pleading expression',
  },
  {
    title: 'ek baar aur soch lo!😫',
    subtitle: 'Kyu aisa kr rahi ho, please maan jao na😫',
    image: 'gifs/ek baar aur soch lo.gif',
    alt: 'A tiny animal peeking up with a pleading expression',
  },
  {
    title: 'Baby, man jao na! Kitna bhav khaogi😭',
    subtitle: 'bhut glt baat hai yrr😭',
    image: 'gifs/baby mann jao na.gif',
    alt: 'A pleading cartoon puppy with teary eyes',
  },
]

const initialImage = 'gifs/Do you love me.gif'
const acceptedImage = 'gifs/i love you.gif'

const confettiPieces = Array.from({ length: 28 }, (_, index) => index)
const floatingHearts = Array.from({ length: 7 }, (_, index) => index)

export function LoveNote() {
  const [noCount, setNoCount] = useState(0)
  const [accepted, setAccepted] = useState(false)
  const [noPosition, setNoPosition] = useState({ x: 50, y: 67 })

  const reaction = reactions[Math.min(Math.max(noCount - 1, 0), reactions.length - 1)]
  const character = accepted
    ? { image: acceptedImage, alt: 'A cartoon character dramatically asks you to reconsider' }
    : noCount === 0
      ? { image: initialImage, alt: 'A cat asks, “Do you love me?”' }
      : reaction

  function dodgeNo() {
    setNoPosition((current) => {
      let nextPosition = current
      while (Math.abs(nextPosition.x - current.x) < 18 && Math.abs(nextPosition.y - current.y) < 18) {
        nextPosition = { x: 10 + Math.random() * 80, y: 10 + Math.random() * 80 }
      }
      return nextPosition
    })
  }

  function handleNoClick() {
    if (noCount >= 3) {
      dodgeNo()
      return
    }
    setNoCount((count) => count + 1)
  }

  return (
    <main className={`love-page${accepted ? ' love-page-success' : ''}`}>
      <FloatingHearts />
      {accepted && <ConfettiAnimation />}
      {reactions.map((item) => (
        <img key={item.image} src={item.image} alt="" className="image-preload" />
      ))}
      <img src={acceptedImage} alt="" className="image-preload" />

      <section className={`love-card${accepted ? ' love-card-success' : ''}`} aria-live="polite" aria-atomic="true">
        <div className="eyebrow"><span className="eyebrow-dot" /> a little question for you</div>
        <div className={`art-frame${accepted ? ' art-frame-success' : ''}`}>
          <CharacterArt
            key={character.image}
            character={character}
            className={`character-art${accepted ? ' character-art-success' : noCount === 2 ? ' character-art-dramatic' : ''}`}
          />
          {accepted && <span aria-hidden="true" className="heart-halo"><Heart size={260} strokeWidth={1.1} /></span>}
        </div>

        <p className="note-kicker">{accepted ? 'the very best answer' : 'be honest…'}</p>
        <h1 key={accepted ? 'accepted' : `question-${noCount}`} className="proposal-title">
          {accepted ? 'I knew it! You love me a lot!' : noCount === 0 ? 'Do you love me?🤗' : reaction.title}
        </h1>
        <p key={`subtitle-${accepted}-${noCount}`} className="note-subtitle">
          {accepted
            ? 'Vanshu is the luckiest person!'
            : noCount === 0
              ? 'Vanshu is all yours, be honest…'
              : reaction.subtitle}
        </p>

        {accepted ? (
          <div className="accepted-message">You just made my whole day.</div>
        ) : (
          <div className={`answer-row${noCount >= 2 ? ' answer-row-dodge' : ''}`}>
            <button className="answer-button yes-button" onClick={() => setAccepted(true)}>
              Yes <Heart size={16} fill="currentColor" aria-hidden="true" />
            </button>
            {noCount < 3 && (
              <div className="no-lane">
                <NoButton onClick={handleNoClick} />
              </div>
            )}
          </div>
        )}
        {!accepted && <p className="tiny-footnote">there&apos;s only one right answer, just saying</p>}
      </section>
      {!accepted && noCount >= 3 && (
        <NoButton floating noPosition={noPosition} onClick={handleNoClick} onDodge={dodgeNo} />
      )}
    </main>
  )
}

function NoButton({
  floating = false,
  noPosition,
  onClick,
  onDodge,
}: {
  floating?: boolean
  noPosition?: { x: number; y: number }
  onClick: () => void
  onDodge?: () => void
}) {
  return (
    <button
      className={`answer-button no-button${floating ? ' no-button-wide' : ''}`}
      style={floating && noPosition ? { left: `clamp(55px, ${noPosition.x}vw, calc(100vw - 55px))`, top: `clamp(33px, ${noPosition.y}vh, calc(100vh - 33px))` } : undefined}
      onClick={onClick}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse' && floating) onDodge?.()
      }}
      onPointerDown={(event) => {
        if (event.pointerType === 'touch' && floating) {
          event.preventDefault()
          onDodge?.()
        }
      }}
      aria-label={floating ? 'Try to catch No' : 'No, ask me again'}
    >
      No
    </button>
  )
}

function CharacterArt({
  character,
  className,
}: {
  character: { image: string; alt: string }
  className: string
}) {
  return (
    <picture className="character-picture">
      <img src={character.image} alt={character.alt} className={className} />
    </picture>
  )
}

function FloatingHearts() {
  return (
    <div className="floating-hearts" aria-hidden="true">
      {floatingHearts.map((heart) => (
        <Heart key={heart} className={`floating-heart floating-heart-${heart}`} fill="currentColor" strokeWidth={0} />
      ))}
    </div>
  )
}

function ConfettiAnimation() {
  return (
    <div className="confetti-layer" aria-hidden="true">
      {confettiPieces.map((piece) => <span key={piece} className={`confetti confetti-${piece % 6}`} style={{ left: `${(piece * 37) % 100}%`, animationDelay: `${(piece % 9) * 90}ms` }} />)}
      <div className="heart-burst">
        <Heart size={42} fill="currentColor" />
        <Heart size={28} fill="currentColor" />
        <Heart size={22} fill="currentColor" />
      </div>
    </div>
  )
}
