import { useState, useEffect } from 'react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY
      setScrolled(offset > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menu when clicking on a link
  const handleLinkClick = () => {
    setIsOpen(false)
  }

  // Close menu when clicking outside
  const handleOverlayClick = () => {
    setIsOpen(false)
  }

  return (
    <>
      <nav className={scrolled ? 'scrolled' : ''}>
        <div className="nav-container">
          {/* Logo */}
          <div className="nav-logo">
            <span>Elite Drive UAE</span>
          </div>

          {/* Desktop Menu */}
          <ul className="nav-menu">
            <li><a href="#services" onClick={handleLinkClick}>Services</a></li>
            <li><a href="#fleet" onClick={handleLinkClick}>Fleet</a></li>
            <li><a href="#calculator" onClick={handleLinkClick}>Calculator</a></li>
            <li><a href="#contact" onClick={handleLinkClick}>Contact</a></li>
          </ul>

          {/* Hamburger Button */}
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
          </ul>
        </div>
      </nav>

      {/* Overlay for mobile menu */}
      {isOpen && (
        <div 
          className="mobile-menu-overlay" 
          onClick={handleOverlayClick}
        ></div>
      )}
    </>
  )
}

export default Navbar