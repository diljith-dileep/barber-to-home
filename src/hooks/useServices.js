import { useCallback, useEffect, useState } from 'react'
import { getServices, toService } from '../services/api.js'

export default function useServices() {
  const [services, setServices] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  const fetchServices = useCallback(
    () =>
      getServices()
        .then((payload) => {
          const list = Array.isArray(payload.data) ? payload.data : []
          const active = list
            .map(toService)
            .filter((service) => service.id && service.status.toLowerCase() === 'active')

          setServices(active)
          setStatus('success')
        })
        .catch((err) => {
          setError(err.message || 'Services could not be loaded right now.')
          setStatus('error')
        }),
    [],
  )

  const reload = useCallback(() => {
    setStatus('loading')
    setError('')
    return fetchServices()
  }, [fetchServices])

  useEffect(() => {
    fetchServices()
  }, [fetchServices])

  return { services, status, error, reload }
}
