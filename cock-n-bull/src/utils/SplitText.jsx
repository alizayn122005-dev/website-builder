import React from 'react'

/**
 * A lightweight alternative to GSAP SplitText for word-by-word animation.
 * Breaks text into absolutely positioned lines/words/characters wrapped in overflow-hidden divs.
 */
export function SplitText({ text, className = '', staggerKey = 'char' }) {
  if (!text) return null
  
  const words = text.split(' ')
  
  return (
    <span className={`inline-block ${className}`} aria-label={text}>
      {words.map((word, wordIdx) => (
        <span key={`word-${wordIdx}`} className="inline-block overflow-hidden mr-[0.25em] align-bottom">
          <span className={`split-word inline-block origin-bottom ${staggerKey === 'word' ? 'split-target' : ''}`}>
            {word.split('').map((char, charIdx) => (
              <span 
                key={`char-${wordIdx}-${charIdx}`} 
                className={`inline-block ${staggerKey === 'char' ? 'split-target' : ''}`}
                style={{ whiteSpace: 'pre' }}
              >
                {char}
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  )
}
