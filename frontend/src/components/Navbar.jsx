import { useState, useEffect } from 'react'
// import Logo from 'https://res.cloudinary.com/dnh7x7r5j/image/upload/v1754579837/logo_ulkryx.png'
// import Logo from '../assets/logo.png'
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = () => setIsOpen(false)
  const handleOverlayClick = () => setIsOpen(false)

  return (
    <>
      <nav className={scrolled ? 'scrolled' : ''}>
        <div className="nav-container">

          {/* Logo with Image */}
          <div className="nav-logo">
            <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
    <img 
      src="https://res.cloudinary.com/dnh7x7r5j/image/upload/v1754579837/logo_ulkryx.png"
      alt="Elite Drive UAE Logo"
      style={{ height: '45px', objectFit: 'contain' }}
      loading='lazy'
    />
    <p style={{ 
      marginLeft: '0.75rem',
      whiteSpace: 'nowrap',
      color: '#FFD700', // Optional: ensure visibility
      fontWeight: '600' // Optional: make it more professional
    }}>
      Elite Drive UAE
    </p>
  </Link>
          </div>

          {/* Desktop Menu */}
          <ul className="nav-menu">
            <li><a href="#services" onClick={handleLinkClick}>Services</a></li>
            <li><a href="#fleet" onClick={handleLinkClick}>Fleet</a></li>
            <li><a href="#calculator" onClick={handleLinkClick}>Calculator</a></li>
            <li><a href="#contact" onClick={handleLinkClick}>Contact</a></li>
            <li><a href="/login" onClick={handleLinkClick}>Login</a></li>
          </ul>

          {/* Hamburger */}
          <button 
            className={`hamburger ${isOpen ? 'active' : ''}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${isOpen ? 'active' : ''}`}>
          <ul>
            <li><a href="#services" onClick={handleLinkClick}>Services</a></li>
            <li><a href="#fleet" onClick={handleLinkClick}>Fleet</a></li>
            <li><a href="#calculator" onClick={handleLinkClick}>Calculator</a></li>
            <li><a href="#contact" onClick={handleLinkClick}>Contact</a></li>
            <li><a href="/login" onClick={handleLinkClick}>Login</a></li>
          </ul>
        </div>
      </nav>

      {/* Overlay for mobile */}
      {isOpen && <div className="mobile-menu-overlay" onClick={handleOverlayClick}></div>}
    </>
  )
}

export default Navbar
