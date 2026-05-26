import { useState, useEffect } from 'react'
import axios from 'axios'
import LoadingIndicator from '../components/LoadingIndicator'

// ============================================================
// HALAMAN ABOUT
// Menerapkan: useState, useEffect, Conditional Rendering, Axios
// ============================================================
export default function About() {
  const [activeTab, setActiveTab] = useState('about')
  const [statsLoading, setStatsLoading] = useState(true)
  const [stats, setStats] = useState([])
  const [nowPlaying, setNowPlaying] = useState([])
  const [upcoming, setUpcoming] = useState([])
  const [moviesLoading, setMoviesLoading] = useState(true)
  const [moviesError, setMoviesError] = useState(null)
  const TMDB_TOKEN = import.meta.env.VITE_TMDB_TOKEN
  const [showAlert, setShowAlert] = useState(false)
  const [formName, setFormName] = useState('')
  const [formEmail, setFormEmail] = useState('')
  const [formCategory, setFormCategory] = useState('feedback')
  const [formMsg, setFormMsg] = useState('')

  useEffect(() => {
    setStatsLoading(true)
    Promise.all([
      axios.get('https://jsonplaceholder.typicode.com/photos?_limit=10'),
      axios.get('https://jsonplaceholder.typicode.com/users'),
      axios.get('https://jsonplaceholder.typicode.com/comments?_limit=10'),
    ])
      .then(([photosRes, usersRes, commentsRes]) => {
        setStats([
          { icon: '🎬', value: '40', label: 'Film Tersedia' },
          { icon: '👤', value: usersRes.data.length + '+', label: 'Pengguna Aktif' },
          { icon: '✍️', value: commentsRes.data.length + '+', label: 'Ulasan' },
          { icon: '🎭', value: '5', label: 'Kategori Mood' },
        ])
        setStatsLoading(false)
      })
      .catch((err) => {
        console.error('Axios error:', err)
        setStatsLoading(false)
      })
  }, [])

    useEffect(() => {
    setMoviesLoading(true)
    Promise.all([
      axios.get('https://api.themoviedb.org/3/movie/now_playing', {
        headers: { Authorization: `Bearer ${TMDB_TOKEN}` },
        params: { language: 'id-ID', page: 1 }
      }),
      axios.get('https://api.themoviedb.org/3/movie/upcoming', {
        headers: { Authorization: `Bearer ${TMDB_TOKEN}` },
        params: { language: 'id-ID', page: 1 }
      }),
    ])
      .then(([nowRes, upcomingRes]) => {
        setNowPlaying(nowRes.data.results.slice(0, 6))
        setUpcoming(upcomingRes.data.results.slice(0, 6))
        setMoviesLoading(false)
      })
      .catch((err) => {
        console.error('Gagal ambil data TMDB:', err)
        setMoviesError('Gagal memuat data film dari TMDB API.')
        setMoviesLoading(false)
      })
  }, [])

  const handleFormSubmit = (e) => {
    e.preventDefault()
    setShowAlert(true)
    setFormName(''); setFormEmail(''); setFormMsg(''); setFormCategory('feedback')
    setTimeout(() => setShowAlert(false), 4000)
  }

  const TABS = [
    { id: 'about', label: 'ℹ️ Tentang' },
    { id: 'team', label: '👥 Tim' },
    { id: 'updates', label: '📰 Update' },
    { id: 'contact', label: '📬 Kontak' },
  ]

  return (
    <main style={{ minHeight: '100vh', background: 'var(--bg)', paddingTop: 68 }}>

      {/* Hero */}
      <section style={{
        background: 'linear-gradient(to bottom, rgba(229,9,20,0.1) 0%, transparent 100%)',
        padding: '3rem 4% 2rem',
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <div style={{ background: 'var(--red)', color: 'white', fontSize: 10, fontWeight: 700, letterSpacing: 1.5, padding: '3px 10px', borderRadius: 2, textTransform: 'uppercase' }}>M</div>
            <span style={{ color: 'var(--text-dim)', fontSize: 13, letterSpacing: 1, textTransform: 'uppercase' }}>Info</span>
          </div>
          <h1 className="page-title">
            Tentang <span className="red">MovieMood</span>
          </h1>
          <p style={{ color: 'var(--text-dim)', fontSize: 15, marginTop: 10 }}>
            Platform rekomendasi film berdasarkan suasana hati.
          </p>
        </div>
      </section>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 4% 4rem' }}>

        {/* Tab Navigation */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 36, flexWrap: 'wrap', borderBottom: '1px solid var(--border)', paddingBottom: 0 }}>
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
              style={{ borderRadius: '4px 4px 0 0', borderBottom: 'none' }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB: TENTANG */}
        {activeTab === 'about' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 32, alignItems: 'start' }}>
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text)', marginBottom: 16 }}>
                Apa itu MovieMood?
              </h2>
              <p style={{ color: 'var(--text-dim)', lineHeight: 1.8, marginBottom: 14, fontSize: 15 }}>
                MovieMood adalah aplikasi web yang membantu kamu menemukan film terbaik sesuai mood saat ini. Dibangun menggunakan React JS dengan state management, data fetching via Axios, dan tampilan responsif dengan Tailwind CSS.
              </p>
              <p style={{ color: 'var(--text-dim)', lineHeight: 1.8, marginBottom: 24, fontSize: 15 }}>
                Aplikasi memanfaatkan Public API (JSONPlaceholder) untuk menampilkan data real-time, dan menyimpan preferensi pengguna di localStorage.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {['HTML5 Semantic', 'Tailwind CSS', 'React JS', 'Axios', 'REST API', 'CSS Grid', 'Flexbox', 'localStorage'].map((tech) => (
                  <span key={tech} className="tech-badge">{tech}</span>
                ))}
              </div>
            </div>

            <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 28 }}>
              <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 22 }}>
                📈 Statistik Platform
              </p>
              {statsLoading ? (
                <LoadingIndicator message="Memuat statistik dari API..." />
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  {stats.map((s, idx) => (
                    <div className="stat-card" key={idx}>
                      <div style={{ fontSize: 26, marginBottom: 8 }}>{s.icon}</div>
                      <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--red)', marginBottom: 4 }}>{s.value}</div>
                      <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 500 }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB: TIM */}
        {activeTab === 'team' && (
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text)', marginBottom: 10 }}>Tim Pengembang</h2>
            <p style={{ color: 'var(--muted)', marginBottom: 28, fontSize: 15, lineHeight: 1.7 }}>
              MovieMood dikembangkan oleh kelompok Ghufron Syududu pada mata kuliah Pemrograman Web sebagai proyek UTS. Kami menggabungkan keahlian dalam React JS, Axios, dan desain UI untuk menciptakan pengalaman rekomendasi film yang menyenangkan dan mudah digunakan.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 18 }}>
              {[
                { name: 'Muhammad Saqif', role: 'useState & Mood Filter', emoji: '👨‍💻', badge: 'useState' },
                { name: 'Putra Jati Pratama', role: 'useEffect & localStorage', emoji: '🎨', badge: 'useEffect' },
                { name: 'Anton Dika', role: 'Axios & Data Integration', emoji: '⚙️', badge: 'Axios' },
              ].map((member) => (
                <div className="team-card" key={member.name}>
                  <div style={{ fontSize: 44, marginBottom: 12 }}>{member.emoji}</div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>{member.name}</h3>
                  <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 14, lineHeight: 1.5 }}>{member.role}</p>
                  <span style={{
                    background: 'var(--red-dim)', color: 'var(--red)',
                    border: '1px solid var(--border-red)',
                    fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 3,
                  }}>{member.badge}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: UPDATE API */}
       {activeTab === 'updates' && (
      <div>
        {moviesLoading && <LoadingIndicator message="Mengambil data film dari TMDB..." />}

        {!moviesLoading && moviesError && (
          <p style={{ color: '#ff6b6b' }}>⚠️ {moviesError}</p>
        )}

        {!moviesLoading && !moviesError && (
          <>
            {/* NOW PLAYING */}
            <div className="section-heading" style={{ marginBottom: 16 }}>
              <span className="row-label" />
              Sedang Tayang di Bioskop
              <span style={{
                background: 'rgba(70,211,105,0.12)', color: '#46d369',
                border: '1px solid rgba(70,211,105,0.3)',
                padding: '2px 10px', borderRadius: 3, fontSize: 11, fontWeight: 700,
              }}>
                ✓ {nowPlaying.length} Film
              </span>
            </div>
            <p style={{ color: 'var(--muted)', fontSize: 14, marginBottom: 20 }}>
              Data real-time dari <strong style={{ color: 'var(--text-dim)' }}>TMDB API /movie/now_playing</strong> via Axios.
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
              gap: 8, marginBottom: 40,
            }}>
              {nowPlaying.map((movie) => (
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
                    <div style={{
                      position: 'absolute', top: 6, left: 6,
                      background: 'rgba(0,0,0,0.75)', borderRadius: 2,
                      padding: '2px 7px', fontSize: 10, fontWeight: 700, color: '#f5c518',
                    }}>
                      ⭐ {movie.vote_average.toFixed(1)}
                    </div>
                    <div style={{
                      position: 'absolute', top: 6, right: 6,
                      background: 'var(--red)', borderRadius: 2,
                      padding: '2px 7px', fontSize: 9, fontWeight: 700, color: 'white',
                    }}>
                      TAYANG
                    </div>
                    <div className="card-overlay" />
                  </div>
                  <div style={{ padding: '10px 12px' }}>
                    <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)', lineHeight: 1.4, marginBottom: 4 }}>
                      {movie.title}
                    </p>
                    <p style={{ fontSize: 11, color: 'var(--muted)' }}>
                      {movie.release_date?.slice(0, 4)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="gradient-line" />

            {/* UPCOMING */}
            <div className="section-heading" style={{ marginBottom: 16, marginTop: 8 }}>
              <span className="row-label" />
              Segera Tayang
              <span style={{
                background: 'rgba(70,211,105,0.12)', color: '#46d369',
                border: '1px solid rgba(70,211,105,0.3)',
                padding: '2px 10px', borderRadius: 3, fontSize: 11, fontWeight: 700,
              }}>
                ✓ {upcoming.length} Film
              </span>
            </div>
            <p style={{ color: 'var(--muted)', fontSize: 14, marginBottom: 20 }}>
              Data real-time dari <strong style={{ color: 'var(--text-dim)' }}>TMDB API /movie/upcoming</strong> via Axios.
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
              gap: 8,
            }}>
              {upcoming.map((movie) => (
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
                    <div style={{
                      position: 'absolute', top: 6, left: 6,
                      background: 'rgba(0,0,0,0.75)', borderRadius: 2,
                      padding: '2px 7px', fontSize: 10, fontWeight: 700, color: '#f5c518',
                    }}>
                      ⭐ {movie.vote_average.toFixed(1)}
                    </div>
                    <div style={{
                      position: 'absolute', top: 6, right: 6,
                      background: '#46d369', borderRadius: 2,
                      padding: '2px 7px', fontSize: 9, fontWeight: 700, color: '#141414',
                    }}>
                      SOON
                    </div>
                    <div className="card-overlay" />
                  </div>
                  <div style={{ padding: '10px 12px' }}>
                    <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)', lineHeight: 1.4, marginBottom: 4 }}>
                      {movie.title}
                    </p>
                    <p style={{ fontSize: 11, color: 'var(--muted)' }}>
                      Rilis: {movie.release_date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    )}

        {/* TAB: KONTAK */}
        {activeTab === 'contact' && (
          <div style={{ maxWidth: 560 }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text)', marginBottom: 20 }}>
              Hubungi Kami
            </h2>
            {showAlert && (
              <div className="alert-success">✅ Pesan berhasil dikirim! Kami akan segera merespons.</div>
            )}
            <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div>
                <label style={{ fontSize: 12, color: 'var(--text-dim)', display: 'block', marginBottom: 7, fontWeight: 600, letterSpacing: 0.5, textTransform: 'uppercase' }}>Nama Lengkap</label>
                <input type="text" className="contact-input" placeholder="Masukkan nama lengkap" value={formName} onChange={(e) => setFormName(e.target.value)} required />
              </div>
              <div>
                <label style={{ fontSize: 12, color: 'var(--text-dim)', display: 'block', marginBottom: 7, fontWeight: 600, letterSpacing: 0.5, textTransform: 'uppercase' }}>Email</label>
                <input type="email" className="contact-input" placeholder="nama@email.com" value={formEmail} onChange={(e) => setFormEmail(e.target.value)} required />
              </div>
              <div>
                <label style={{ fontSize: 12, color: 'var(--text-dim)', display: 'block', marginBottom: 7, fontWeight: 600, letterSpacing: 0.5, textTransform: 'uppercase' }}>Kategori</label>
                <select className="contact-input filter-select" value={formCategory} onChange={(e) => setFormCategory(e.target.value)} style={{ width: '100%' }}>
                  <option value="feedback">💬 Feedback</option>
                  <option value="bug">🐛 Laporkan Bug</option>
                  <option value="feature">✨ Request Fitur</option>
                  <option value="other">📝 Lainnya</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: 12, color: 'var(--text-dim)', display: 'block', marginBottom: 7, fontWeight: 600, letterSpacing: 0.5, textTransform: 'uppercase' }}>Pesan</label>
                <textarea className="contact-input" rows={5} placeholder="Tulis pesanmu di sini..." value={formMsg} onChange={(e) => setFormMsg(e.target.value)} required style={{ resize: 'vertical' }} />
              </div>
              <button type="submit" className="submit-btn" style={{ alignSelf: 'flex-start' }}>▶ Kirim Pesan</button>
            </form>
          </div>
        )}
      </div>
    </main>
  )
}
