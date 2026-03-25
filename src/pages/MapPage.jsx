import MapView from '../components/MapView'

export default function MapPage({ obras, obraFoco, onClearFoco, onVerFichas }) {
  return (
    <div className="flex flex-col flex-1 relative overflow-hidden">
      <MapView obras={obras} obraFoco={obraFoco} onClearFoco={onClearFoco} />

      {/* Leyenda */}
      <div className="absolute bottom-4 left-3 bg-white/95 rounded-2xl p-3 shadow-lg z-[500] text-[11px]">
        <p className="font-semibold text-gray-800 mb-1.5">Convenciones</p>
        {[
          ['#C53030', 'Calle cerrada'],
          ['#1B6B47', 'Ruta alterna'],
          ['#D97706', 'En proceso'],
        ].map(([c, l]) => (
          <div key={l} className="flex items-center gap-1.5 mb-1">
            <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: c }} />
            <span className="text-gray-500">{l}</span>
          </div>
        ))}
      </div>

      <button
        onClick={onVerFichas}
        className="absolute bottom-4 right-3 z-[500] flex items-center gap-2 px-4 py-2.5 rounded-full text-white text-[13px] font-semibold shadow-lg"
        style={{ background: '#1B6B47' }}
      >
        📋 Ver fichas
      </button>
    </div>
  )
}