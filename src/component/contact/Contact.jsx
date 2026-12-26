import './contact.css'
import { FaInstagram, FaWhatsapp, FaEnvelope } from 'react-icons/fa'
import { FaArrowUpRightFromSquare } from 'react-icons/fa6'

const Contact = () => {
  return (
    <section className="contact section-container" id="contact">
      <div className="contact-heading">
        <p className="section-label">GET IN TOUCH</p>
        <h2 className="section-title">Have a project in mind?</h2>
        <p>Let's turn your ideas into something creative. Feel free to reach out!</p>
      </div>

      <div className="contact-options">
        <a
          href="https://instagram.com/username"
          target="_blank"
          rel="noreferrer"
          className="contact-card"
        >
          <FaInstagram className="contact-icon" />
          <span className="contact-card-text">
            <strong>Instagram</strong>
            <small>Send me a DM</small>
          </span>
          <FaArrowUpRightFromSquare className="contact-arrow" />
        </a>

        <a
          href="https://wa.me/91XXXXXXXXXX"
          target="_blank"
          rel="noreferrer"
          className="contact-card"
        >
          <FaWhatsapp className="contact-icon" />
          <span className="contact-card-text">
            <strong>WhatsApp</strong>
            <small>Let's have a conversation</small>
          </span>
          <FaArrowUpRightFromSquare className="contact-arrow" />
        </a>

        <a href="mailto:example@gmail.com" className="contact-card">
          <FaEnvelope className="contact-icon" />
          <span className="contact-card-text">
            <strong>Email</strong>
            <small>For project enquiries</small>
          </span>
          <FaArrowUpRightFromSquare className="contact-arrow" />
        </a>
      </div>

      <footer className="contact-footer">
        <a href="#home" className="footer-brand">zenith agencies<span>.</span></a>

        <div className="contact-socials">
          <a href="https://www.instagram.com/zenith_agency07/" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://wa.me/917902531448" target="_blank" rel="noreferrer">WhatsApp</a>
          <a href="mailto:zenithagency07official@gmail.com">Email</a>
        </div>

        <p>© {new Date().getFullYear()} All rights reserved.</p>
      </footer>
    </section>
  )
}

export default Contact
