import { useRef, useState } from 'react'

export default function SearchInput({ value, onValueChange, ...props }) {
  const composing = useRef(false)
  const [draft, setDraft] = useState(null)

  return (
    <input
      {...props}
      value={draft ?? value}
      onCompositionStart={(event) => {
        composing.current = true
        setDraft(event.currentTarget.value)
      }}
      onChange={(event) => {
        const nextValue = event.currentTarget.value
        if (composing.current) setDraft(nextValue)
        else if (nextValue !== value) onValueChange(nextValue)
      }}
      onCompositionEnd={(event) => {
        composing.current = false
        setDraft(null)
        if (event.currentTarget.value !== value) onValueChange(event.currentTarget.value)
      }}
    />
  )
}
