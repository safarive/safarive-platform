import { useCallback, useEffect, useState } from 'react'
export function useLoad<T>(fn: () => Promise<T>, initial: T) {
  const [data, setData] = useState(initial), [error, setError] = useState(''), [loading, setLoading] = useState(true)
  const reload = useCallback(() => fn().then(setData, e => setError(e.message)).finally(() => setLoading(false)), [fn])
  useEffect(() => { reload() }, [reload])
  return { data, error, loading, reload }
}
