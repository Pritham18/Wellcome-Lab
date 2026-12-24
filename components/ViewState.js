'use client'

import { createContext, useContext, useState, useRef } from 'react'

// Only retain navigation and checklist state in this tab, across Next page changes.
const Views = createContext(null)
export function ViewState({ children }) {
  const cache = useRef(new Map())
  return <Views.Provider value={cache.current}>{children}</Views.Provider>
}
export function useView(key, initial) {
  const cache = useContext(Views)
  const [value, setValue] = useState(() => cache.get(key) ?? initial)
  function save(next) {
    cache.set(key, next)
    setValue(next)
  }
  return [value, save]
}
