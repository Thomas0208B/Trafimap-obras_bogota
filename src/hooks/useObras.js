import { useState } from 'react'
import { OBRAS_INICIALES } from '../data/obras'

export function useObras() {
  const [obras, setObras] = useState(OBRAS_INICIALES)

  const agregarObra = (nueva) => {
    setObras(prev => [{ ...nueva, id: Date.now(), rutaAlterna: [] }, ...prev])
  }

  const obrasActivas = obras.filter(o => o.estado === 'activa').length

  return { obras, agregarObra, obrasActivas }
}