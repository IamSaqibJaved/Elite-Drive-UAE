// Fleet.jsx
import Slider from "react-slick"
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"
// import rollsroyce from '../assets/rollsroyce.jpg'
// import BMW from '../assets/bmw.jpg'
// import range from '../assets/range.jpg'
// import Mercedes from '../assets/merc.jpg'

const cars = [
  { 
    name: "Mercedes S-Class", 
    image: "https://res.cloudinary.com/dnh7x7r5j/image/upload/v1754581201/merc_m1fkxn.jpg",
    description: "Ultimate luxury sedan"
  },
  { 
    name: "Rolls Royce Ghost", 
    image: "https://res.cloudinary.com/dnh7x7r5j/image/upload/v1754579864/rollsroyce_b9xf9r.jpg",
    description: "Pinnacle of luxury"
  },
  { 
    name: "BMW 7 Series", 
    image: "https://res.cloudinary.com/dnh7x7r5j/image/upload/v1754579869/bmw_z8iwwp.jpg",
    description: "Executive excellence"
  },
  { 
    name: "Range Rover Vogue", 
    image: "https://res.cloudinary.com/dnh7x7r5j/image/upload/v1754581258/range_syygzu.jpg",
    description: "Luxury SUV comfort"
  },
]

const FleetShowcase = () => {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 600,
    autoplaySpeed: 1000,
    slidesToShow: 3,
    slidesToScroll: 1,
    pauseOnHover: true,
    responsive: [
      { 
        breakpoint: 1024, 
        settings: { 
          slidesToShow: 2,
          slidesToScroll: 1
        } 
      },
      { 
        breakpoint: 600, 
        settings: { 
          slidesToShow: 1,
          slidesToScroll: 1
        } 
      }
    ]
  }

  return (
    <section id="fleet">
      <h2>Our Premium Fleet</h2>
      <div className="fleet-slider">
        <Slider {...settings}>
          {cars.map((car, i) => (
            <div className="fleet-card" key={i}>
              <img 
               src={car.image}
                alt={car.name}
                loading="lazy"
              />
              <h4>{car.name}</h4>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  )
}

export default FleetShowcase