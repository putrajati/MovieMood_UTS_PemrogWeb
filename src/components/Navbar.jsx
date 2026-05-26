import { NavLink } from 'react-router-dom'
import { useState, useEffect } from 'react'

// Komponen Navbar: Header semantik yang muncul di semua halaman
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={`navbar-glass ${scrolled ? 'scrolled' : ''}`}
      style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100 }}
    >
      <div style={{
        maxWidth: 1280,
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 68,
        padding: '0 4%',
      }}>
        {/* Logo */}
        <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: 0, textDecoration: 'none' }}>
          <span className="logo-text" style={{ fontSize: 28, letterSpacing: '-1px' }}>MovieMood</span>
        </NavLink>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', gap: 24, alignItems: 'center' }} className="hidden-mobile">
          <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>Beranda</NavLink>
          <NavLink to="/favorites" className={({ isActive }) => isActive ? 'active' : ''}>Favorit</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>Tentang</NavLink>
          <div style={{
            width: 34, height: 34, borderRadius: 4,
            background: 'var(--red)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16, cursor: 'pointer',
          }}>💀</div>
        </nav>

        {/* Hamburger mobile */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="show-mobile"
          style={{
            background: 'none', border: 'none',
            color: 'var(--text)', cursor: 'pointer', fontSize: 22, padding: '4px',
          }}
          aria-label="Toggle menu"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <nav style={{
          background: 'rgba(20,20,20,0.98)',
          padding: '1rem 4%',
          display: 'flex', flexDirection: 'column', gap: 20,
          borderTop: '1px solid var(--border)',
        }}>
          <NavLink to="/" onClick={() => setMenuOpen(false)} className={({ isActive }) => isActive ? 'active' : ''}>Beranda</NavLink>
          <NavLink to="/favorites" onClick={() => setMenuOpen(false)} className={({ isActive }) => isActive ? 'active' : ''}>Favorit</NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)} className={({ isActive }) => isActive ? 'active' : ''}>Tentang</NavLink>
        </nav>
      )}

      <style>{`
        @media (min-width: 640px) {
          .hidden-mobile { display: flex !important; }
          .show-mobile { display: none !important; }
        }
        @media (max-width: 639px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { flex !important; }
        }
      `}</style>
    </header>
  )
}
