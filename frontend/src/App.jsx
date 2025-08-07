import { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

// Components
import Navbar from './components/Navbar'
import HeroSection from './components/Hero'
import ServicesSection from './components/Services'
import FleetShowcase from './components/Fleet'
import BookingCalculator from './components/BookingCalculator'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import Dashboard from './components/dashboard'
import Login from './components/Login'


// Styles
import './styles/services.css'
import './styles/nav.css'
import './styles/hero.css'
import './styles/fleet.css'
import './styles/contact.css'
import './styles/calculator.css'
import './styles/footer.css'
import './styles/login.css'
import './styles/dashboard.css'
import './styles/style.css'

const Home = () => (
  <>
    <Navbar />
    <HeroSection />
    <ServicesSection />
    <FleetShowcase />
    <BookingCalculator />
    <ContactForm />
    <Footer />
  </>
)

const App = () => {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <div className="loader">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  )
}

export default App
