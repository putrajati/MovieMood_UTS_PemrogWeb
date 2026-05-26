import { useState, useEffect } from 'react'
import axios from 'axios'
import { INITIAL_MOVIES, MOODS, MOOD_ICONS } from '../data/movies'
import MovieCard from '../components/MovieCard'
import LoadingIndicator from '../components/LoadingIndicator'

// ============================================================
// HALAMAN HOME: Halaman utama MovieMood
// Menerapkan: useState, useEffect, Conditional Rendering, Axios
// ============================================================
export default function Home() {
  // ================================================================
  // === useState: Manajemen state filter mood dan pencarian ===
  // ================================================================
  const [activeMood, setActiveMood] = useState('Semua')
  const [searchQuery, setSearchQuery] = useState('')

  // === useState: State untuk daftar ID film favorit ===
  const [favIds, setFavIds] = useState([])

  // === useState: State untuk data dari Public API (Axios) ===
  const [apiMovies, setApiMovies] = useState([])
  const [apiLoading, setApiLoading] = useState(true)
  const [apiError, setApiError] = useState(null)

  const TMDB_TOKEN = import.meta.env.VITE_TMDB_TOKEN

  // === useState: Featured film (hero banner) ===
  const [featuredIndex, setFeaturedIndex] = useState(0)

  // ================================================================
  // === useEffect: Load favorites dari localStorage saat mount ===
  // dependency array [] = hanya berjalan SEKALI saat komponen pertama mount
  // ================================================================
  useEffect(() => {
    const storedFavs = JSON.parse(localStorage.getItem('movie_favorites')) || []
    setFavIds(storedFavs)
  }, [])

  // ================================================================
  // === useEffect: Auto-rotate featured film setiap 5 detik ===
  // ================================================================
  useEffect(() => {
    const interval = setInterval(() => {
      setFeaturedIndex(prev => (prev + 1) % INITIAL_MOVIES.slice(0, 5).length)
    }, 5000)
    return () => clearInterval(interval) // cleanup function
  }, [])

  // ================================================================
  // === useEffect: Ambil data foto dari Public API menggunakan Axios ===
  // ================================================================
    useEffect(() => {
    setApiLoading(true)
    setApiError(null)
    axios
      .get('https://api.themoviedb.org/3/movie/popular', {
        headers: {
          Authorization: `Bearer ${TMDB_TOKEN}`
        },
        params: {
          language: 'id-ID',
          page: 1
        }
      })
      .then((response) => {
        setApiMovies(response.data.results)
        setApiLoading(false)
      })
      .catch((error) => {
        console.error('Gagal mengambil data API:', error)
        setApiError('Gagal memuat data dari API. Periksa koneksi internet Anda.')
        setApiLoading(false)
      })
  }, [])

  // === Fungsi toggle favorit ===
  const toggleFavorite = (id) => {
    let updatedFavs
    if (favIds.includes(id)) {
      updatedFavs = favIds.filter((favId) => favId !== id)
    } else {
      updatedFavs = [...favIds, id]
    }
    setFavIds(updatedFavs)
    localStorage.setItem('movie_favorites', JSON.stringify(updatedFavs))
  }

  // ================================================================
  // === Conditional Rendering: Filter film berdasarkan mood & pencarian ===
  // ================================================================
  const filteredMovies = INITIAL_MOVIES.filter((movie) => {
    const matchMood = activeMood === 'Semua' || movie.mood === activeMood
    const q = searchQuery.toLowerCase().trim()
    const matchTitle = movie.title.toLowerCase().includes(q)
    const matchMoodText = movie.mood.toLowerCase().includes(q)
    const matchTags = movie.tags.some((tag) => tag.includes(q))
    return matchMood && (q === '' || matchTitle || matchMoodText || matchTags)
  })

  const featuredFilm = INITIAL_MOVIES[featuredIndex]

  return (
    <main style={{ minHeight: '100vh', background: 'var(--bg)' }}>

      {/* ====== HERO BANNER ====== */}
      <section
        style={{
          position: 'relative',
          minHeight: '85vh',
          display: 'flex',
          alignItems: 'flex-end',
          paddingBottom: 80,
          background: `linear-gradient(
            to right,
            rgba(20,20,20,0.95) 0%,
            rgba(20,20,20,0.6) 50%,
            rgba(20,20,20,0.1) 100%
          ), linear-gradient(
            to bottom,
            rgba(20,20,20,0.3) 0%,
            rgba(20,20,20,0) 40%,
            rgba(20,20,20,0.85) 80%,
            rgba(20,20,20,1) 100%
          ), url('${featuredFilm.img}') center/cover no-repeat`,
          transition: 'background 0.8s ease',
        }}
      >
        <div style={{ position: 'absolute', inset: 0 }} className="vignette" />

        <div style={{ maxWidth: 1280, width: '100%', margin: '0 auto', padding: '0 4%', position: 'relative', zIndex: 1 }}>
          {/* Featured label */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            marginBottom: 14,
          }}>
            <div style={{
              background: 'var(--red)', color: 'white',
              fontSize: 10, fontWeight: 700, letterSpacing: 1.5,
              padding: '3px 10px', borderRadius: 2, textTransform: 'uppercase',
            }}>M</div>
            <span style={{ color: 'var(--text-dim)', fontSize: 13, letterSpacing: 1, textTransform: 'uppercase' }}>Film Pilihan</span>
          </div>

          <h1 className="hero-title" style={{ maxWidth: 620, marginBottom: 16 }}>
            {featuredFilm.title}
          </h1>

          <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 20, flexWrap: 'wrap' }}>
            <span className="match-badge" style={{ fontSize: 12 }}>
              {Math.round((parseFloat(featuredFilm.rating) / 10) * 100)}% Cocok
            </span>
            <span style={{ color: '#b3b3b3', fontSize: 13 }}>{featuredFilm.year}</span>
            <span style={{
              border: '1px solid #b3b3b3', color: '#b3b3b3',
              fontSize: 10, padding: '1px 6px', borderRadius: 2,
            }}>{featuredFilm.genre}</span>
            <span style={{ color: '#f5c518', fontSize: 13 }}>⭐ {featuredFilm.rating}</span>
          </div>

          <p style={{ color: '#b3b3b3', fontSize: 15, maxWidth: 480, lineHeight: 1.6, marginBottom: 28 }}>
            Mood: <strong style={{ color: 'white' }}>{featuredFilm.mood}</strong> · {featuredFilm.tags.slice(0, 3).join(', ')}
          </p>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <button className="btn-red">▶ Tonton Sekarang</button>
            <button
              className="btn-ghost"
              onClick={() => toggleFavorite(featuredFilm.id)}
            >
              {favIds.includes(featuredFilm.id) ? '♥ Favorit' : '+ Daftar Saya'}
            </button>
          </div>

          {/* Hero dot indicators */}
          <div style={{ display: 'flex', gap: 6, marginTop: 24 }}>
            {INITIAL_MOVIES.slice(0, 5).map((_, i) => (
              <button
                key={i}
                onClick={() => setFeaturedIndex(i)}
                style={{
                  width: i === featuredIndex ? 24 : 8,
                  height: 3, border: 'none', borderRadius: 2,
                  background: i === featuredIndex ? 'var(--red)' : 'rgba(255,255,255,0.3)',
                  cursor: 'pointer', transition: 'all 0.3s', padding: 0,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ====== MAIN CONTENT ====== */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 4% 4rem' }}>

        {/* ====== Search & Filter ====== */}
        <section style={{ padding: '2.5rem 0 2rem' }}>
          {/* Form Pencarian - Semantic HTML */}
          <form
            onSubmit={(e) => e.preventDefault()}
            role="search"
            aria-label="Pencarian Film"
            style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', marginBottom: 20 }}
          >
            <div className="search-box">
              <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 16 }}>🔍</span>
              <input
                type="search"
                placeholder="Cari film, mood, genre..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Cari film berdasarkan mood"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', fontSize: 16, padding: '0 4px' }}
                >✕</button>
              )}
            </div>
          </form>

          {/* Mood Filter Pills */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {MOODS.map((mood) => (
              <button
                key={mood}
                className={`mood-btn ${activeMood === mood ? 'active' : ''}`}
                onClick={() => { setActiveMood(mood); setSearchQuery('') }}
              >
                {MOOD_ICONS[mood]} {mood}
              </button>
            ))}
          </div>
        </section>

        {/* ====== Film Grid ====== */}
        <section aria-label="Rekomendasi Film">
          <div className="section-heading">
            <span className="row-label" />
            Rekomendasi untuk Kamu
            <span style={{
              background: 'var(--red-dim)', color: 'var(--red)',
              border: '1px solid var(--border-red)',
              padding: '2px 10px', borderRadius: 3, fontSize: 11, fontWeight: 700,
            }}>
              {filteredMovies.length} Film
            </span>
          </div>

          {/* Conditional Rendering: Kosong */}
          {filteredMovies.length === 0 ? (
            <div className="empty-state">
              <div style={{ fontSize: 48, marginBottom: 16 }}>🎭</div>
              <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>Film Tidak Ditemukan</h3>
              <p style={{ color: 'var(--muted)', fontSize: 14 }}>
                Coba kata kunci emosi lainnya atau ganti filter mood.
              </p>
            </div>
          ) : (
            <div className="movie-row" style={{ marginBottom: '3.5rem' }}>
              {filteredMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  isFavorite={favIds.includes(movie.id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          )}
        </section>

        <div className="gradient-line" />

{/* ====== SECTION: Data dari API menggunakan Axios ====== */}
<section aria-label="Film Populer dari TMDB API">
  <div className="section-heading">
    <span className="row-label" />
    Film Populer Saat Ini
    {!apiLoading && !apiError && (
      <span style={{
        background: 'rgba(70,211,105,0.12)', color: '#46d369',
        border: '1px solid rgba(70,211,105,0.3)',
        padding: '2px 10px', borderRadius: 3, fontSize: 11, fontWeight: 700,
      }}>
        ✓ {apiMovies.length} Film Berhasil Dimuat
      </span>
    )}
  </div>

  <p style={{ color: 'var(--muted)', fontSize: 14, marginBottom: 24 }}>
    Data real-time dari{' '}
    <strong style={{ color: 'var(--text-dim)' }}>TMDB API</strong> menggunakan Axios.
  </p>

  {/* Conditional Rendering: Loading */}
  {apiLoading && <LoadingIndicator message="Sedang mengambil film populer dari TMDB..." />}

  {/* Conditional Rendering: Error */}
  {!apiLoading && apiError && (
    <div style={{
      background: 'rgba(229,9,20,0.08)', border: '1px solid var(--border-red)',
      borderRadius: 'var(--radius)', padding: '16px 20px', color: '#ff6b6b', fontSize: 14,
    }}>
      ⚠️ {apiError}
    </div>
  )}

        {/* Conditional Rendering: Data berhasil */}
        {!apiLoading && !apiError && apiMovies.length > 0 && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
            gap: 8,
          }}>
            {apiMovies.map((movie) => (
              <div className="api-card" key={movie.id}>
                <div style={{ position: 'relative', overflow: 'hidden' }}>
                  <img
                    src={
                      movie.poster_path
                        ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
                        : 'https://via.placeholder.com/300x450?text=No+Image'
                    }
                    alt={movie.title}
                    style={{ width: '100%', height: 200, objectFit: 'cover', display: 'block' }}
                    loading="lazy"
                  />
                  {/* Badge rating */}
                  <div style={{
                    position: 'absolute', top: 6, left: 6,
                    background: 'rgba(0,0,0,0.75)', borderRadius: 2,
                    padding: '2px 7px', fontSize: 10, fontWeight: 700, color: '#f5c518',
                  }}>
                    ⭐ {movie.vote_average.toFixed(1)}
                  </div>
                  {/* Badge tahun */}
                  <div style={{
                    position: 'absolute', top: 6, right: 6,
                    background: 'var(--red)', borderRadius: 2,
                    padding: '2px 7px', fontSize: 9, fontWeight: 700, color: 'white',
                  }}>
                    {movie.release_date?.slice(0, 4)}
                  </div>
                  <div className="card-overlay" />
                </div>
                <div style={{ padding: '10px 12px' }}>
                  <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)', lineHeight: 1.4, marginBottom: 6 }}>
                    {movie.title}
                  </p>
                  <p style={{ fontSize: 11, color: 'var(--muted)', lineHeight: 1.5 }}>
                    {movie.overview
                      ? movie.overview.slice(0, 80) + '...'
                      : 'Tidak ada deskripsi.'}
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
