/* eslint-disable no-unused-vars */
import { useState } from 'react'

const ContactForm = () => {
  const [form, setForm] = useState({ 
    name: '', 
    email: '', 
    phone: '', 
    service: 'Airport Transfer',
    message: '' 
  })
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)

    if (!form.name || !form.email || !form.message) {
      setStatus('Please fill all required fields')
      setLoading(false)
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(form.email)) {
      setStatus('Please enter a valid email address')
      setLoading(false)
      return
    }

    if (form.phone && !/^\d{11}$/.test(form.phone)) {
      setStatus('Phone number must be exactly 11 digits')
      setLoading(false)
      return
    }

    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (res.ok) {
        setStatus('Thank you! Your message has been sent successfully.')
        setForm({ name: '', email: '', phone: '', service: 'Airport Transfer', message: '' })
      } else {
        const data = await res.json()
        setStatus(data.error || 'Failed to send message. Please try again.')
      }
    } catch (error) {
      setStatus('Network error. Please check your connection and try again.')
    }

    setLoading(false)
  }

  return (
    <section id="contact">
      <h2>Contact Us</h2>
      <p style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '1.1rem', color: '#666' }}>
        Ready to experience luxury? Get in touch with us today.
      </p>

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
          <input
            name="name"
            type="text"
            placeholder="Your Full Name *"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Your Email Address *"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            name="phone"
            type="tel"
            placeholder="Your Phone Number"
            value={form.phone}
            onChange={handleChange}
          />
          <select
            name="service"
            value={form.service}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '1rem 1.5rem',
              border: '2px solid #e0e0e0',
              borderRadius: '12px',
              fontSize: '1rem',
              background: '#ffffff'
            }}
          >
            <option value="Airport Transfer">Airport Transfer</option>
            <option value="Corporate Travel">Corporate Travel</option>
            <option value="City Tour">City Tour</option>
            <option value="Wedding/Event">Wedding/Event</option>
            <option value="Hourly Rental">Hourly Rental</option>
            <option value="Other">Other</option>
          </select>
          <textarea
            name="message"
            placeholder="Your Message (Include pickup/drop-off, date & time) *"
            value={form.message}
            onChange={handleChange}
            rows="5"
            required
          />
        </div>

        <button 
          type="submit" 
          className="btn-gold"
          disabled={loading}
          style={{ 
            opacity: loading ? 0.7 : 1,
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Sending...' : 'Send Message'}
        </button>

        {status && (
          <p style={{ 
            color: status.includes('success') || status.includes('sent') ? '#28a745' : '#dc3545',
            fontWeight: '500',
            marginTop: '1rem'
          }}>
            {status}
          </p>
        )}
      </form>
    </section>
  )
}

export default ContactForm
