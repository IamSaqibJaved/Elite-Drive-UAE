// Services.jsx
const ServicesSection = () => {
  const services = [
    {
      title: "Airport Transfers",
      description: "Seamless luxury transfers to and from Dubai International Airport with professional chauffeurs and premium vehicles."
    },
    {
      title: "Corporate Travel",
      description: "Executive transportation solutions for business meetings, conferences, and corporate events across the UAE."
    },
    {
      title: "City Tours",
      description: "Discover Dubai and the UAE in comfort and style with our personalized luxury sightseeing tours."
    }
  ]

  return (
    <section id="services">
      <h2>Our Services</h2>
      <div className="services">
        {services.map((service, i) => (
          <div key={i} className="card">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ServicesSection