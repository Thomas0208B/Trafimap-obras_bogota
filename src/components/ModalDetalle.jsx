import { motion, AnimatePresence } from 'framer-motion'

const estadoConfig = {
  activa:     { label: 'Activa',     bg: '#FEE2E2', color: '#C53030' },
  proceso:    { label: 'En proceso', bg: '#FEF9C3', color: '#92400E' },
  finalizada: { label: 'Finalizada', bg: '#D1EAD9', color: '#1B6B47' },
}

export default function ModalDetalle({ obra, onClose, onVerMapa }) {
  if (!obra) return null
  const cfg = estadoConfig[obra.estado]

  return (
    <AnimatePresence>
      <motion.div
        className="absolute inset-0 z-50 flex flex-col justify-end"
        style={{ background: 'rgba(0,0,0,0.45)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={e => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          className="bg-white rounded-t-3xl overflow-y-auto"
          style={{ maxHeight: '88%' }}
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 28, stiffness: 300 }}
        >
          <div className="p-5 pb-8">
            <div className="w-10 h-1 bg-gray-200 rounded mx-auto mb-4" />

            <div className="flex justify-between items-start mb-4">
              <div className="flex-1 pr-3">
                <h2 className="font-bold text-gray-900 text-[17px] leading-snug" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {obra.nombre}
                </h2>
                <p className="text-gray-400 text-[13px] mt-1">📍 {obra.localidad}</p>
              </div>
              <span
                className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
                style={{ background: cfg.bg, color: cfg.color }}
              >
                {cfg.label}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              {[
                ['Entidad', obra.entidad],
                ['Localidad', obra.localidad],
                ['Inicio', obra.inicio || '—'],
                ['Fin estimado', obra.fin || '—'],
              ].map(([k, v]) => (
                <div key={k} className="bg-[#F7F6F3] rounded-xl p-3">
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">{k}</p>
                  <p className="text-[13px] text-gray-800 font-medium mt-0.5">{v}</p>
                </div>
              ))}
            </div>

            <div className="mb-4">
              <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1">Dirección</p>
              <p className="text-sm text-gray-800">{obra.direccion}</p>
            </div>

            {obra.ruta && (
              <div className="mb-4">
                <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1">Ruta alterna</p>
                <button
                  onClick={() => { onClose(); onVerMapa(obra.id) }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold"
                  style={{ background: '#D1EAD9', color: '#1B6B47' }}
                >
                  🗺 {obra.ruta}
                </button>
              </div>
            )}

            {obra.desc && (
              <div className="mb-5">
                <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1">Descripción</p>
                <p className="text-sm text-gray-700 leading-relaxed">{obra.desc}</p>
              </div>
            )}

            <button
              onClick={onClose}
              className="w-full py-3 rounded-2xl text-gray-400 font-medium text-sm bg-gray-100"
            >
              Cerrar
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}