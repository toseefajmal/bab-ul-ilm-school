
import { Link } from 'react-router-dom'
import { FiBookOpen, FiMapPin, FiPhone, FiMail } from 'react-icons/fi'

function WebsiteFooter() {
  return (
    <footer className="website-footer">
      <div className="website-container footer-grid">
        <div className="footer-about">
          <div className="footer-brand">
            <FiBookOpen />
            <h2>Bab-ul-Ilm School</h2>
          </div>
          <p>
            Providing quality education and helping students build a
            bright, successful and responsible future.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/academics">Academics</Link>
          <Link to="/admissions">Admissions</Link>
        </div>

        <div>
          <h3>Important Links</h3>
          <Link to="/gallery">Gallery</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/login">Student / Teacher Login</Link>
        </div>

        <div>
          <h3>Contact Information</h3>
          <p><FiMapPin /> Punjab, Pakistan</p>
          <p><FiPhone /> Add school phone number</p>
          <p><FiMail /> Add school email</p>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Bab-ul-Ilm School. Developed by Toseef ajmal.
      </div>
    </footer>
  )
}

export default WebsiteFooter
