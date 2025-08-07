// BookingCalculator.jsx
import { useState } from 'react'

const BookingCalculator = () => {
  const [distance, setDistance] = useState('')
  const [passengers, setPassengers] = useState('1')
  const baseRate = 12 // AED per km
  const passengerMultiplier = passengers > 4 ? 1.2 : 1
  const cost = distance ? Math.round(distance * baseRate * passengerMultiplier) : 0

  return (
    <section id="calculator">
      <h2>Booking Calculator</h2>
      <p style={{ marginBottom: '2rem', color: '#666', fontSize: '1.1rem' }}>
        Get an instant estimate for your luxury ride
      </p>
      
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
        <input
          type="number"
          placeholder="Distance in kilometers"
          value={distance}
          onChange={e => setDistance(e.target.value)}
          min="1"
          max="1000"
        />
        
        <select 
          value={passengers}
          onChange={e => setPassengers(e.target.value)}
          style={{
            width: '100%',
            maxWidth: '400px',
            padding: '1rem 1.5rem',
            border: '2px solid #e0e0e0',
            borderRadius: '12px',
            fontSize: '1.1rem',
            background: '#ffffff'
          }}
        >
          <option value="1">1 Passenger</option>
          <option value="2">2 Passengers</option>
          <option value="3">3 Passengers</option>
          <option value="4">4 Passengers</option>
          <option value="5">5+ Passengers</option>
        </select>
      </div>

      <p>
        Estimated Cost: <strong style={{ color: '#FFD700' }}>AED {cost.toLocaleString()}</strong>
      </p>
      
      {cost > 0 && (
        <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#888' }}>
          *Final price may vary based on traffic, waiting time, and additional services
        </p>
      )}
    </section>
  )
}

export default BookingCalculator