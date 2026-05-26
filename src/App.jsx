import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Favorites from './pages/Favorites'
import About from './pages/About'

// Komponen App utama: mengatur routing antar halaman
function App() {
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      {/* Navbar ditampilkan di semua halaman */}
      <Navbar />

      {/* React Router: menentukan komponen berdasarkan URL */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/about" element={<About />} />
      </Routes>

      {/* Footer - Semantic HTML */}
      <footer style={{
        borderTop: '1px solid var(--border)',
        padding: '2rem 4%',
        background: '#000',
      }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <span style={{ fontSize: 22, fontWeight: 700, color: 'var(--red)', letterSpacing: '-0.5px', textTransform: 'uppercase' }}>MovieMood</span>
            <p style={{ color: 'var(--muted)', fontSize: 12, marginTop: 4 }}>
              © 2026 MovieMood · UTS Pemrograman Web · AMIKOM Yogyakarta
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {['React', 'Axios', 'Tailwind'].map(t => (
              <span key={t} style={{
                background: 'rgba(255,255,255,0.06)', color: 'var(--text-dim)',
                border: '1px solid var(--border)',
                padding: '3px 10px', borderRadius: 3, fontSize: 11, fontWeight: 600,
              }}>{t}</span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
