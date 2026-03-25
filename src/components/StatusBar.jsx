export default function StatusBar() {
  const hora = new Date().toLocaleTimeString('es-CO', {
    hour: '2-digit', minute: '2-digit', hour12: false
  })
  return (
    <div className="flex justify-between items-center px-6 py-2 bg-[#0D4A2F] text-white text-sm font-semibold">
      <span>{hora}</span>
      <span className="text-xs opacity-80">●●● WiFi 🔋</span>
    </div>
  )
}