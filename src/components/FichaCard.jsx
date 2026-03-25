import { motion } from 'framer-motion'

const estadoConfig = {
  activa:     { label: 'Activa',     bg: '#FEE2E2', color: '#C53030' },
  proceso:    { label: 'En proceso', bg: '#FEF9C3', color: '#92400E' },
  finalizada: { label: 'Finalizada', bg: '#D1EAD9', color: '#1B6B47' },
}

export default function FichaCard({ obra, onClick, index }) {
  const cfg = estadoConfig[obra.estado]
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      onClick={onClick}
      className="bg-white rounded-2xl overflow-hidden shadow-sm active:scale-[0.98] cursor-pointer"
      style={{ boxShadow: '0 1px 8px rgba(0,0,0,0.07)' }}
    >
      <div className="p-3.5">
        <div className="flex justify-between items-start gap-2">
          <div className="flex-1">
            <p className="font-semibold text-[14px] text-gray-900 leading-tight">{obra.nombre}</p>
            <p className="text-[12px] text-gray-400 mt-0.5">📍 {obra.direccion} · {obra.localidad}</p>
          </div>
          <span
            className="text-[11px] font-semibold px-2.5 py-1 rounded-full flex-shrink-0"
            style={{ background: cfg.bg, color: cfg.color }}
          >
            {cfg.label}
          </span>
        </div>
      </div>
      <div
        className="flex gap-4 px-3.5 py-2 border-t text-[11px] text-gray-400"
        style={{ borderColor: '#f0f0ec' }}
      >
        <span>Entidad: <strong className="text-gray-700">{obra.entidad}</strong></span>
        <span>Fin: <strong className="text-gray-700">{obra.fin}</strong></span>
      </div>
    </motion.div>
  )
}