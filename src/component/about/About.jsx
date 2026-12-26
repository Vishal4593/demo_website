import './about.css'
import Focus from '../focus/Focus'
import photo from 'https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTEwL3dvcmxkZmFjZXNsYWJfc2Vla19hX3N0dWRpb19waG90b19vZl9hX3N1Y2Nlc3NmdWxfYnVzaW5lc3NtYW5fZV83NzAxZTU2Zi01NGZiLTRhOWUtYTY0ZC0wZWQ0ODIwNjBkNWYucG5n.png'

const About = () => {

  return (
    <section className="about section-container" id="about">
      <div className="about-left">
        <div className="about-image-backdrop"></div>
        <div className="about-image-card">
          <img src={photo} alt="Designer portrait" className="about-img" />
        </div>
      </div>

      <div className="about-right">
        <p className="section-label">A LITTLE INTRODUCTION</p>
        <h2 className="section-title">About Me</h2>
        <p className="about-desc">
          I'm a passionate graphic designer focused on creating creative,
          professional, and visually engaging designs. I enjoy turning ideas
          into meaningful visuals that help brands stand out.
        </p>

        <div className="about-focus">
          <h3 className="about-focus-title">My Focus</h3>
          <Focus />
        </div>
      </div>
    </section>
  )
}

export default About
