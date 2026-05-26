import { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { INITIAL_MOVIES } from '../data/movies'
import LoadingIndicator from '../components/LoadingIndicator'

// ============================================================
// HALAMAN FAVORITES
// Menerapkan: useState, useEffect, Conditional Rendering, Axios
// ============================================================
export default function Favorites() {
  const [favIds, setFavIds] = useState([])
  const [filterGenre, setFilterGenre] = useState('Semua')
  const [apiUsers, setApiUsers] = useState([])
  const [usersLoading, setUsersLoading] = useState(true)
  const [usersError, setUsersError] = useState(null)

  useEffect(() => {
    const storedFavs = JSON.parse(localStorage.getItem('movie_favorites')) || []
    setFavIds(storedFavs)
  }, [])

  useEffect(() => {
    setUsersLoading(true)
    axios
      .get('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        setApiUsers(response.data)
        setUsersLoading(false)
      })
      .catch((error) => {
        console.error('Axios error:', error)
        setUsersError('Gagal memuat data pengguna dari API.')
        setUsersLoading(false)
      })
  }, [])

  const removeFavorite = (id) => {
    const updatedFavs = favIds.filter((favId) => favId !== id)
    setFavIds(updatedFavs)
    localStorage.setItem('movie_favorites', JSON.stringify(updatedFavs))
  }

  const favoriteMovies = INITIAL_MOVIES.filter((movie) => favIds.includes(movie.id))
  const displayedFavorites = filterGenre === 'Semua'
    ? favoriteMovies
    : favoriteMovies.filter((m) => m.genre === filterGenre)
  const genres = ['Semua', ...new Set(favoriteMovies.map((m) => m.genre))]

  return (
    <main style={{ minHeight: '100vh', background: 'var(--bg)', paddingTop: 68 }}>

      {/* Hero */}
      <section style={{
        background: 'linear-gradient(to bottom, rgba(229,9,20,0.15) 0%, transparent 100%)',
        padding: '3rem 4% 2rem',
      }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <div style={{ background: 'var(--red)', color: 'white', fontSize: 10, fontWeight: 700, letterSpacing: 1.5, padding: '3px 10px', borderRadius: 2, textTransform: 'uppercase' }}>M</div>
            <span style={{ color: 'var(--text-dim)', fontSize: 13, letterSpacing: 1, textTransform: 'uppercase' }}>Koleksi Pribadi</span>
          </div>
          <h1 className="page-title">
            Daftar <span className="red">Favorit</span>
          </h1>
          <p style={{ color: 'var(--text-dim)', fontSize: 15, marginTop: 10 }}>
            Film pilihan yang kamu simpan dari beranda utama.
          </p>
        </div>
      </section>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 4% 4rem' }}>

        {/* Statistik */}
        {favoriteMovies.length > 0 && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
            gap: 12, marginBottom: '2rem',
          }}>
            {[
              { icon: '🎬', value: favoriteMovies.length, label: 'Film Favorit' },
              {
                icon: '⭐', label: 'Rating Rata-rata',
                value: favoriteMovies.length > 0
                  ? (favoriteMovies.reduce((a, m) => a + parseFloat(m.rating), 0) / favoriteMovies.length).toFixed(1)
                  : '0',
              },
              { icon: '🎭', value: new Set(favoriteMovies.map((m) => m.genre)).size, label: 'Genre' },
            ].map((s) => (
              <div className="stat-card" key={s.label}>
                <div style={{ fontSize: 22, marginBottom: 6 }}>{s.icon}</div>
                <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--red)', marginBottom: 2 }}>{s.value}</div>
                <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 500 }}>{s.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Conditional Rendering: kosong atau daftar film */}
        {favoriteMovies.length === 0 ? (
          <div className="empty-state">
            <div style={{ fontSize: 52, marginBottom: 16 }}>🎭</div>
            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Belum Ada Film Favorit</h3>
            <p style={{ color: 'var(--muted)', fontSize: 14, marginBottom: 20, lineHeight: 1.6 }}>
              Telusuri film menarik di beranda dan tambahkan ke daftarmu.
            </p>
            <Link to="/" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'var(--red)', color: 'white',
              textDecoration: 'none', padding: '10px 24px',
              borderRadius: 'var(--radius)', fontWeight: 700, fontSize: 14,
            }}>
              ▶ Jelajahi Film
            </Link>
          </div>
        ) : (
          <>
            {/* Form Filter Genre */}
            <form
              style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1.5rem', flexWrap: 'wrap' }}
              onSubmit={(e) => e.preventDefault()}
            >
              <label style={{ color: 'var(--text-dim)', fontSize: 13, fontWeight: 500 }}>Filter Genre:</label>
              <select
                className="filter-select"
                value={filterGenre}
                onChange={(e) => setFilterGenre(e.target.value)}
              >
                {genres.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
              <span style={{
                background: 'var(--red-dim)', color: 'var(--red)',
                border: '1px solid var(--border-red)',
                padding: '4px 12px', borderRadius: 3, fontSize: 12, fontWeight: 700,
              }}>
                {displayedFavorites.length} film
              </span>
            </form>

            <div className="movie-row" style={{ marginBottom: '4rem' }}>
              {displayedFavorites.map((movie) => (
                <article className="movie-card" key={movie.id}>
                  <div style={{ position: 'relative', overflow: 'hidden' }}>
                    <img className="card-img" src={movie.img} alt={movie.title} loading="lazy" />
                    <div className="card-overlay" />
                    <span className="genre-badge">{movie.genre}</span>
                    <div style={{
                      position: 'absolute', bottom: 10, left: 10,
                      display: 'flex', alignItems: 'center', gap: 5,
                    }}>
                      <span className="match-badge">{Math.round((parseFloat(movie.rating)/10)*100)}% cocok</span>
                    </div>
                  </div>
                  <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', flexGrow: 1, gap: 8 }}>
                    <h3 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', lineHeight: 1.35, minHeight: 36 }}>
                      {movie.title}
                    </h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ background: 'var(--red-dim)', color: 'var(--red)', border: '1px solid var(--border-red)', fontSize: 9, fontWeight: 700, padding: '2px 7px', borderRadius: 2, textTransform: 'uppercase' }}>{movie.mood}</span>
                      <span style={{ color: 'var(--muted)', fontSize: 12 }}>{movie.year}</span>
                    </div>
                    <button className="remove-btn" onClick={() => removeFavorite(movie.id)}>
                      🗑️ Hapus
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        <div className="gradient-line" />

        {/* Data Pengguna dari API */}
        <section aria-label="Data Pengguna dari Public API">
          <div className="section-heading">
            <span className="row-label" />
            Komunitas Pengguna
            {!usersLoading && !usersError && (
              <span style={{ background: 'rgba(70,211,105,0.12)', color: '#46d369', border: '1px solid rgba(70,211,105,0.3)', padding: '2px 10px', borderRadius: 3, fontSize: 11, fontWeight: 700 }}>
                ✓ {apiUsers.length} Users
              </span>
            )}
          </div>
          <p style={{ color: 'var(--muted)', fontSize: 14, marginBottom: 24 }}>
            Data dari <strong style={{ color: 'var(--text-dim)' }}>JSONPlaceholder /users</strong> menggunakan Axios.
          </p>

          {usersLoading && <LoadingIndicator message="Mengambil data pengguna dari API..." />}
          {!usersLoading && usersError && (
            <div style={{ background: 'var(--red-dim)', border: '1px solid var(--border-red)', borderRadius: 'var(--radius)', padding: '16px 20px', color: '#ff6b6b' }}>
              ⚠️ {usersError}
            </div>
          )}
          {!usersLoading && !usersError && apiUsers.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 14 }}>
              {apiUsers.map((user) => (
                <div className="api-user-card" key={user.id}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                    <div style={{
                      width: 42, height: 42, borderRadius: 4,
                      background: 'var(--red)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 18, fontWeight: 700, color: 'white',
                    }}>
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <p style={{ fontWeight: 700, fontSize: 14, color: 'var(--text)' }}>{user.name}</p>
                      <p style={{ fontSize: 12, color: 'var(--text-dim)', fontWeight: 500 }}>@{user.username}</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <p style={{ fontSize: 12, color: 'var(--muted)', display: 'flex', gap: 6, alignItems: 'center' }}>
                      <span>✉️</span> {user.email}
                    </p>
                    <p style={{ fontSize: 12, color: 'var(--muted)', display: 'flex', gap: 6, alignItems: 'center' }}>
                      <span>🌐</span> {user.website}
                    </p>
                    <p style={{ fontSize: 12, color: 'var(--muted)', display: 'flex', gap: 6, alignItems: 'center' }}>
                      <span>🏢</span> {user.company?.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
