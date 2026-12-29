'use client'

import { useEffect, useState } from 'react'

export default function TypedRole({ text }: { text: string }) {
  const [typed, setTyped] = useState('')

  useEffect(() => {
    setTyped('')
    let i = 0
    const interval = setInterval(() => {
      if (i < text.length) {
        setTyped(text.slice(0, i + 1))
        i++
      } else {
        clearInterval(interval)
      }
    }, 50)
    return () => clearInterval(interval)
  }, [text])

  return (
    <p className="mt-3 text-lg text-primary-400" aria-label={text}>
      {typed}
      <span className="typewriter-cursor" />
    </p>
  )
}
