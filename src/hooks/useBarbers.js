import { useCallback, useEffect, useState } from 'react'
import { getBarbers, toBarber } from '../services/api.js'

export default function useBarbers() {
  const [barbers, setBarbers] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  const fetchBarbers = useCallback(
    () =>
      getBarbers()
        .then((payload) => {
          const list = Array.isArray(payload.data) ? payload.data : []
          const active = list
            .map(toBarber)
            .filter((barber) => barber.id && barber.status.toLowerCase() === 'active')

          setBarbers(active)
          setStatus('success')
        })
        .catch((err) => {
          setError(err.message || 'Barbers could not be loaded right now.')
          setStatus('error')
        }),
    [],
  )

  const reload = useCallback(() => {
    setStatus('loading')
    setError('')
    return fetchBarbers()
  }, [fetchBarbers])

  useEffect(() => {
    fetchBarbers()
  }, [fetchBarbers])

  return { barbers, status, error, reload }
}
