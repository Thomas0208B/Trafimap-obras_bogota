import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import FichaCard from '../components/FichaCard'
import ModalNuevaObra from '../components/ModalNuevaObra'
import ModalDetalle from '../components/ModalDetalle'

export default function FichasPage({ obras, onAgregar, onVerMapa }) {
  const [modalNueva, setModalNueva] = useState(false)
  const [detalleObra, setDetalleObra] = useState(null)

  return (
    <div className="flex flex-col flex-1 overflow-hidden bg-[#F7F6F3] relative">

      {/* Header fijo */}
      <div className="bg-white px-4 pt-4 pb-3 border-b border-gray-100 flex-shrink-0">
        <h2 className="font-bold text-gray-900 text-[16px] mb-3" style={{ fontFamily: 'Syne, sans-serif' }}>
          Fichas de obras
        </h2>
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => setModalNueva(true)}
          className="w-full py-3 rounded-2xl text-white font-semibold text-[14px] flex items-center justify-center gap-2"
          style={{ background: '#1B6B47' }}
        >
          <span className="text-lg leading-none">＋</span> Registrar nueva obra
        </motion.button>
      </div>

      {/* Lista de fichas */}
      <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2.5">
        <AnimatePresence>
          {obras.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center pt-16 text-gray-400"
            >
              <p className="text-4xl mb-3">🏗</p>
              <p className="text-sm">No hay fichas registradas.<br />Agrega la primera obra.</p>
            </motion.div>
          ) : (
            obras.map((o, i) => (
              <FichaCard
                key={o.id}
                obra={o}
                index={i}
                onClick={() => setDetalleObra(o)}
              />
            ))
          )}
        </AnimatePresence>
      </div>

      {/* Modales */}
      <ModalNuevaObra
        open={modalNueva}
        onClose={() => setModalNueva(false)}
        onGuardar={onAgregar}
      />

      {detalleObra && (
        <ModalDetalle
          obra={detalleObra}
          onClose={() => setDetalleObra(null)}
          onVerMapa={(id) => { setDetalleObra(null); onVerMapa(id) }}
        />
      )}
    </div>
  )
}