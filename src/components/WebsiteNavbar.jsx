
import { useState } from 'react'
import {
  FiMenu,
  FiX,
  FiBookOpen,
} from 'react-icons/fi'

function WebsiteNavbar({ activePage, onNavigate, onAdminLogin }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { name: 'Home', page: 'home' },
    { name: 'About Us', page: 'about' },
    { name: 'Academics', page: 'academics' },
    { name: 'Admissions', page: 'admissions' },
    { name: 'Gallery', page: 'gallery' },
    { name: 'Contact', page: 'contact' },
  ]

  const handlePageChange = (page) => {
    onNavigate(page)
    setMenuOpen(false)
  }

  return (
    <header className="website-header">
      <div className="website-topbar">
        <div className="topbar-content">
          <span>Welcome to Bab-ul-Ilm School</span>
          <span>Quality Education for a Better Future</span>
        </div>
      </div>

      <nav className="navbar website-container">
        <button
          className="school-brand"
          onClick={() => handlePageChange('home')}
        >
          <div className="brand-icon">
            <FiBookOpen />
          </div>

          <div>
            <h2>Bab-ul-Ilm</h2>
            <span>School System</span>
          </div>
        </button>

        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

        <div className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          {links.map((link) => (
            <button
              key={link.page}
              type="button"
              className={activePage === link.page ? 'active' : ''}
              onClick={() => handlePageChange(link.page)}
            >
              {link.name}
            </button>
          ))}

          <button
            type="button"
            className="portal-button"
            onClick={() => {
              setMenuOpen(false)
              onAdminLogin()
            }}
          >
            Admin Login
          </button>
        </div>
      </nav>
    </header>
  )
}

export default WebsiteNavbar
