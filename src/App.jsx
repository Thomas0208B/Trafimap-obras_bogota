import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useObras } from './hooks/useObras'
import StatusBar from './components/StatusBar'
import BottomNav from './components/BottomNav'
import MapPage from './pages/MapPage'
import FichasPage from './pages/FichasPage'
import './styles/index.css'

export default function App() {
  const { obras, agregarObra, obrasActivas } = useObras()
  const [tab, setTab] = useState('mapa')
  const [obraFoco, setObraFoco] = useState(null)

  const irAMapa = (id) => {
    const obra = obras.find(o => o.id === id)
    setObraFoco(obra)
    setTab('mapa')
  }

  return (
    <div className="phone">
      <StatusBar />

      {/* Header */}
      <div className="flex-shrink-0 px-5 py-3" style={{ background: '#0D4A2F' }}>
        <div className="flex justify-between items-center">
          <div>
            <p className="text-white font-bold text-xl" style={{ fontFamily: 'Syne, sans-serif' }}>
              ObrasBog
            </p>
            <p className="text-white/60 text-[11px]">Obras públicas · Bogotá D.C.</p>
          </div>
          <motion.span
            key={obrasActivas}
            initial={{ scale: 1.3 }}
            animate={{ scale: 1 }}
            className="px-3 py-1 rounded-full text-white text-[12px] font-semibold"
            style={{ background: '#D97706' }}
          >
            {obrasActivas} activa{obrasActivas !== 1 ? 's' : ''}
          </motion.span>
        </div>
      </div>

      {/* Contenido */}
      <div className="flex-1 overflow-hidden relative">
        <AnimatePresence mode="wait">
          {tab === 'mapa' ? (
            <motion.div
              key="mapa"
              className="absolute inset-0 flex flex-col"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <MapPage
                obras={obras}
                obraFoco={obraFoco}
                onClearFoco={() => setObraFoco(null)}
                onVerFichas={() => setTab('fichas')}
              />
            </motion.div>
          ) : (
            <motion.div
              key="fichas"
              className="absolute inset-0 flex flex-col"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <FichasPage
                obras={obras}
                onAgregar={agregarObra}
                onVerMapa={irAMapa}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <BottomNav tab={tab} setTab={setTab} />
    </div>
  )
}