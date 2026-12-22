import { createContext, useContext } from 'react'
export const VisitContext = createContext(null)
export function useVisit() {
  const context = useContext(VisitContext)
  if (!context) throw new Error('A visit component needs a school visit record')
  return context
}
