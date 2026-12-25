import './services.css'
import { FaPenNib, FaShapes, FaBullhorn, FaLightbulb } from 'react-icons/fa'

const Services = () => {
  const services = [
    {
      title: 'Brand Identity',
      description: 'Building a consistent visual identity that helps your brand feel recognizable.',
      icon: <FaShapes />
    },
    {
      title: 'Poster Design',
      description: 'Creating eye-catching posters for promotions, events and campaigns.',
      icon: <FaPenNib />
    },
    {
      title: 'Social Media Design',
      description: 'Designing engaging visuals that give your social media a clear style.',
      icon: <FaBullhorn />
    },
    {
      title: 'Creative Design',
      description: 'Turning fresh ideas into thoughtful visuals with a distinct point of view.',
      icon: <FaLightbulb />
    }
  ]

  return (
    <section className="services section-container" id="services">
      <div className="services-heading">
        <p className="section-label">WHAT I DO</p>
        <h2 className="section-title">Creative services for your ideas.</h2>
        <p>From a first concept to a finished design, here's how I can help.</p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <article className="service-card" key={service.title}>
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Services
