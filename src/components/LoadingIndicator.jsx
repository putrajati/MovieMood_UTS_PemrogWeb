// Komponen LoadingIndicator: Menampilkan indikator loading saat data sedang diambil dari API
export default function LoadingIndicator({ message = 'Sedang mengambil data dari API...' }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', padding: '3rem 0', gap: 16,
    }}>
      <div style={{ position: 'relative' }}>
        <div className="spinner-ring" />
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 16,
        }}>▶</div>
      </div>
      <p style={{ color: 'var(--muted)', fontSize: 13, fontWeight: 500 }}>{message}</p>
    </div>
  )
}
