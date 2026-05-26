// Komponen MovieCard: Menampilkan satu kartu film beserta tombol favorit
export default function MovieCard({ movie, isFavorite, onToggleFavorite }) {
  // Simulasi match percentage berdasarkan rating
  const matchPct = Math.round((parseFloat(movie.rating) / 10) * 100)

  return (
    <article className="movie-card">
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <img
          className="card-img"
          src={movie.img}
          alt={movie.title}
          loading="lazy"
        />
        <div className="card-overlay" />

        {/* Badge genre */}
        <span className="genre-badge">{movie.genre}</span>

        {/* Conditional Rendering: badge favorit hanya jika difavoritkan */}
        {isFavorite && <span className="fav-badge">♥</span>}

        {/* Rating */}
        <div style={{
          position: 'absolute', bottom: 10, left: 10,
          display: 'flex', alignItems: 'center', gap: 5,
        }}>
          <span className="match-badge">{matchPct}% cocok</span>
          <span style={{
            background: 'rgba(0,0,0,0.6)', color: '#b3b3b3',
            fontSize: 10, padding: '2px 6px', borderRadius: 2, fontWeight: 600,
          }}>⭐{movie.rating}</span>
        </div>
      </div>

      <div style={{ padding: '12px 12px 12px', display: 'flex', flexDirection: 'column', flexGrow: 1, gap: 8 }}>
        <h3 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', lineHeight: 1.35, minHeight: 36 }}>
          {movie.title}
        </h3>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{
            background: 'var(--red-dim)',
            color: 'var(--red)',
            border: '1px solid var(--border-red)',
            fontSize: 9, fontWeight: 700,
            padding: '2px 7px', borderRadius: 2, textTransform: 'uppercase', letterSpacing: 0.5,
          }}>
            {movie.mood}
          </span>
          <span style={{ color: 'var(--muted)', fontSize: 12 }}>{movie.year}</span>
        </div>

        {/* Tombol toggle favorit */}
        <button
          className={`fav-btn ${isFavorite ? 'active' : ''}`}
          onClick={() => onToggleFavorite(movie.id)}
        >
          {/* Conditional Rendering: label berubah sesuai status */}
          {isFavorite ? '♥ Hapus Favorit' : '♡ Tambah Favorit'}
        </button>
      </div>
    </article>
  )
}
