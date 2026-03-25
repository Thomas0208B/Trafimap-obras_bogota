import { motion } from 'framer-motion'

const tabs = [
  { id: 'mapa',   label: 'Mapa',   icon: '🗺' },
  { id: 'fichas', label: 'Fichas', icon: '📋' },
]

export default function BottomNav({ tab, setTab }) {
  return (
    <div className="flex bg-white border-t border-gray-200 pb-2 flex-shrink-0">
      {tabs.map(t => (
        <button
          key={t.id}
          onClick={() => setTab(t.id)}
          className="flex-1 py-2 flex flex-col items-center gap-1 relative"
        >
          {tab === t.id && (
            <motion.div
              layoutId="tab-indicator"
              className="absolute top-0 left-4 right-4 h-0.5 bg-[#1B6B47] rounded-full"
            />
          )}
          <span className="text-lg">{t.icon}</span>
          <span
            className="text-xs font-medium"
            style={{ color: tab === t.id ? '#1B6B47' : '#888' }}
          >
            {t.label}
          </span>
        </button>
      ))}
    </div>
  )
}