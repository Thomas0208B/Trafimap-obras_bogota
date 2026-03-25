import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

export default function MapView({ obras, obraFoco, onClearFoco }) {
  const mapRef = useRef(null)
  const instanceRef = useRef(null)
  const capasRef = useRef([])

  useEffect(() => {
    if (instanceRef.current) return
    instanceRef.current = L.map(mapRef.current, { zoomControl: false })
      .setView([4.6580, -74.0760], 12)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(instanceRef.current)
    L.control.zoom({ position: 'topright' }).addTo(instanceRef.current)
  }, [])

  useEffect(() => {
    const mapa = instanceRef.current
    if (!mapa) return
    capasRef.current.forEach(c => c.remove())
    capasRef.current = []

    obras.forEach(obra => {
      if (!obra.lat) return
      const color = obra.estado === 'activa' ? '#C53030' : obra.estado === 'proceso' ? '#D97706' : '#1B6B47'
      const icono = L.divIcon({
        html: `<div style="width:22px;height:22px;border-radius:50%;background:${color};border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3)"></div>`,
        className: '', iconSize: [22, 22], iconAnchor: [11, 11]
      })
      const marker = L.marker([obra.lat, obra.lng], { icon: icono })
        .addTo(mapa)
        .bindPopup(`<div style="font-family:Inter,sans-serif">
          <p style="font-weight:600;font-size:14px;margin-bottom:4px">${obra.nombre}</p>
          <p style="font-size:12px;color:#666;margin-bottom:8px">${obra.direccion}</p>
          ${obra.ruta ? `<p style="font-size:12px;color:#1B6B47">↪ ${obra.ruta}</p>` : ''}
        </div>`)
      capasRef.current.push(marker)

      if (obra.rutaAlterna?.length > 1) {
        const verde = L.polyline(obra.rutaAlterna, { color: '#1B6B47', weight: 4, dashArray: '8 4', opacity: 0.85 }).addTo(mapa)
        const roja = L.polyline([[obra.lat - 0.003, obra.lng], [obra.lat + 0.003, obra.lng]], { color: '#C53030', weight: 5 }).addTo(mapa)
        capasRef.current.push(verde, roja)
      }
    })
  }, [obras])

  useEffect(() => {
    if (obraFoco && instanceRef.current) {
      instanceRef.current.setView([obraFoco.lat, obraFoco.lng], 15, { animate: true })
      onClearFoco()
    }
  }, [obraFoco])

  return <div ref={mapRef} style={{ flex: 1 }} />
}