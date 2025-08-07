const Footer = () => {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer>
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '2rem',
        marginBottom: '2rem'
      }}>
        <div>
          <h3 style={{ color: '#FFD700', marginBottom: '1rem', fontSize: '1.5rem' }}>
            Elite Drive UAE
          </h3>
          <p style={{ opacity: 0.8, lineHeight: '1.6' }}>
            Dubai's premier luxury chauffeured car service, providing exceptional transportation experiences across the UAE.
          </p>
        </div>
        
        <div>
          <h4 style={{ color: '#FFD700', marginBottom: '1rem' }}>Contact Info</h4>
          <p style={{ opacity: 0.8, marginBottom: '0.5rem' }}>📞 +971 50 XXX XXXX</p>
          <p style={{ opacity: 0.8, marginBottom: '0.5rem' }}>✉️ info@elitedriveuae.com</p>
          <p style={{ opacity: 0.8 }}>📍 Dubai, United Arab Emirates</p>
        </div>
        
        <div>
          <h4 style={{ color: '#FFD700', marginBottom: '1rem' }}>Services</h4>
          <p style={{ opacity: 0.8, marginBottom: '0.5rem' }}>Airport Transfers</p>
          <p style={{ opacity: 0.8, marginBottom: '0.5rem' }}>Corporate Travel</p>
          <p style={{ opacity: 0.8 }}>Luxury City Tours</p>
        </div>
      </div>
      
      <div style={{ 
        borderTop: '1px solid rgba(255, 255, 255, 0.2)', 
        paddingTop: '2rem',
        textAlign: 'center'
      }}>
        <p>&copy; {currentYear} Elite Drive UAE. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer