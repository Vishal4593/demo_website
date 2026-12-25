import './about.css'
import photo from './../../img/rajini-fans-assemble-share-your-best-desktop-wallpaper-of-v0-jdkghl12haoe1.webp'
import Focus from '../focus/Focus'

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
