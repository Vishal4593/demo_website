import './projects.css'

const Projects = () => {
  const projects = [
    {
      title: 'Project One',
      category: 'Poster Design',
      image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=900&auto=format&fit=crop&q=80',
      description: 'A bold visual concept designed to capture attention.'
    },
    {
      title: 'Project Two',
      category: 'Brand Identity',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiEdYsE44RdMhp7ibNQAWJrrRkHQ0eByduKoRylkQIVA&s=10',
      description: 'A considered identity system with a clear visual direction.'
    },
    {
      title: 'Project Three',
      category: 'Social Media Design',
      image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=900&auto=format&fit=crop&q=80',
      description: 'A social-first design concept made to stand out in a feed.'
    },
    {
      title: 'Project Four',
      category: 'Creative Design',
      image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&auto=format&fit=crop&q=80',
      description: 'An experimental composition exploring colour and form.'
    },
    {
      title: 'Project Five',
      category: 'Poster Design',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900&auto=format&fit=crop&q=80',
      description: 'A visual piece built around strong typography and imagery.'
    },
    {
      title: 'Project Six',
      category: 'Brand Identity',
      image: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=900&auto=format&fit=crop&q=80',
      description: 'A simple, cohesive direction for a modern brand.'
    }
  ]

  return (
    <section className="projects section-container" id="projects">
      <div className="projects-heading">
        <p className="section-label">SELECTED WORK</p>
        <h2 className="section-title">A Collection of Creative Works.</h2>
        <p className="projects-intro">
          Explore selected projects that bring ideas to life through thoughtful design.
        </p>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-image-wrap">
              <img src={project.image} alt={project.title} loading="lazy" />
            </div>
            <div className="project-content">
              <p className="project-category">{project.category}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
