import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LOCALIDADES } from '../data/obras'

const campos = [
  { id: 'nombre',    label: 'Nombre de la obra',        type: 'text',     placeholder: 'Ej: Rehabilitación Calle 72' },
  { id: 'direccion', label: 'Dirección / Ubicación',    type: 'text',     placeholder: 'Ej: Cra 7 con Calle 72' },
  { id: 'entidad',   label: 'Entidad responsable',      type: 'text',     placeholder: 'IDU, ACUEDUCTO, ETB…' },
  { id: 'ruta',      label: 'Ruta alterna sugerida',    type: 'text',     placeholder: 'Ej: Tomar Cra 9 hasta Cll 68' },
]

export default function ModalNuevaObra({ open, onClose, onGuardar }) {
  const [form, setForm] = useState({
    nombre: '', direccion: '', localidad: '', inicio: '', fin: '',
    estado: 'activa', entidad: '', ruta: '', desc: ''
  })

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

  const guardar = () => {
    if (!form.nombre || !form.direccion || !form.localidad) {
      alert('Completa: nombre, dirección y localidad.')
      return
    }
    onGuardar(form)
    setForm({ nombre:'',direccion:'',localidad:'',inicio:'',fin:'',estado:'activa',entidad:'',ruta:'',desc:'' })
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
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
            style={{ maxHeight: '90%' }}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          >
            <div className="p-5 pb-8">
              <div className="w-10 h-1 bg-gray-200 rounded mx-auto mb-5" />
              <h2 className="text-lg font-bold text-gray-900 mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                Registrar obra pública
              </h2>

              {campos.map(c => (
                <div key={c.id} className="mb-3.5">
                  <label className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1">
                    {c.label}
                  </label>
                  <input
                    type={c.type}
                    placeholder={c.placeholder}
                    value={form[c.id]}
                    onChange={e => set(c.id, e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#1B6B47] transition-colors"
                  />
                </div>
              ))}

              <div className="mb-3.5">
                <label className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1">Localidad</label>
                <select
                  value={form.localidad}
                  onChange={e => set('localidad', e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#1B6B47]"
                >
                  <option value="">Seleccionar…</option>
                  {LOCALIDADES.map(l => <option key={l}>{l}</option>)}
                </select>
              </div>

              <div className="flex gap-3 mb-3.5">
                {['inicio','fin'].map(k => (
                  <div key={k} className="flex-1">
                    <label className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1">
                      Fecha {k}
                    </label>
                    <input
                      type="date"
                      value={form[k]}
                      onChange={e => set(k, e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#1B6B47]"
                    />
                  </div>
                ))}
              </div>

              <div className="mb-3.5">
                <label className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1">Estado</label>
                <select
                  value={form.estado}
                  onChange={e => set('estado', e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#1B6B47]"
                >
                  <option value="activa">Activa (calle cerrada)</option>
                  <option value="proceso">En proceso</option>
                  <option value="finalizada">Finalizada</option>
                </select>
              </div>

              <div className="mb-4">
                <label className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1">Descripción</label>
                <textarea
                  rows={3}
                  value={form.desc}
                  onChange={e => set('desc', e.target.value)}
                  placeholder="Carriles afectados, horarios de cierre…"
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#1B6B47] resize-none"
                />
              </div>

              <button
                onClick={guardar}
                className="w-full py-3.5 rounded-2xl text-white font-semibold text-[15px] transition-transform active:scale-[0.98]"
                style={{ background: '#1B6B47' }}
              >
                Guardar ficha
              </button>
              <button
                onClick={onClose}
                className="w-full py-3 mt-2 rounded-2xl text-gray-400 font-medium text-sm bg-gray-100"
              >
                Cancelar
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}