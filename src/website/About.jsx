
import {
  FiBookOpen,
  FiTarget,
  FiEye,
  FiHeart,
  FiCheckCircle,
  FiAward,
  FiUsers,
} from 'react-icons/fi'

import { Link } from 'react-router-dom'

function About() {
  const values = [
    {
      icon: <FiBookOpen />,
      title: 'Quality Education',
      text: 'Encouraging students to learn, understand and achieve their academic goals.',
    },
    {
      icon: <FiHeart />,
      title: 'Respect & Kindness',
      text: 'Building a caring environment based on respect, honesty and kindness.',
    },
    {
      icon: <FiAward />,
      title: 'Discipline',
      text: 'Developing responsibility, confidence and positive habits in students.',
    },
  ]

  return (
    <div className="inner-page premium-about">

      {/* Page Banner */}
      <section className="about-banner">
        <div>
          <span>GET TO KNOW US</span>
          <h1>About Our School</h1>
          <p>
            Building knowledge, character and a brighter future
            for every student.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="about-intro">
        <div className="about-intro-image">
          <img
            src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1000"
            alt="Students learning in classroom"
          />

          <div className="about-image-caption">
            <FiUsers />
            <span>A Better Learning Environment</span>
          </div>
        </div>

        <div className="about-intro-content">
          <span className="about-label">WHO WE ARE</span>

          <h2>Welcome to Bab-ul-Ilm School</h2>

          <p>
            Bab-ul-Ilm School is committed to providing a positive
            educational environment where students can learn,
            develop confidence and build good character.
          </p>

          <p>
            Our aim is to support students through quality teaching,
            discipline, respect and regular academic development.
            We believe every child deserves the opportunity to learn
            and grow.
          </p>

          <div className="about-points">
            <span><FiCheckCircle /> Student-focused learning</span>
            <span><FiCheckCircle /> Supportive teachers</span>
            <span><FiCheckCircle /> Positive school environment</span>
            <span><FiCheckCircle /> Character development</span>
          </div>

          <Link to="/academics" className="home-gold-button">
            Explore Academics <FiBookOpen />
          </Link>
        </div>
      </section>

      {/* Mission Vision Values */}
      <section className="about-purpose">
        <div className="about-section-heading">
          <span className="about-label">OUR PURPOSE</span>
          <h2>What Makes Us Different</h2>
          <p>
            Our principles guide the way we teach, support and
            encourage every student.
          </p>
        </div>

        <div className="about-purpose-grid">

          <div className="about-purpose-card">
            <div className="about-purpose-icon">
              <FiTarget />
            </div>
            <h3>Our Mission</h3>
            <p>
              To provide quality education and help every student
              develop knowledge, confidence and responsibility.
            </p>
          </div>

          <div className="about-purpose-card">
            <div className="about-purpose-icon">
              <FiEye />
            </div>
            <h3>Our Vision</h3>
            <p>
              To create a learning environment where students can
              become educated, capable and responsible citizens.
            </p>
          </div>

          <div className="about-purpose-card">
            <div className="about-purpose-icon">
              <FiHeart />
            </div>
            <h3>Our Values</h3>
            <p>
              Respect, discipline, honesty, hard work and kindness
              are important parts of our school environment.
            </p>
          </div>

        </div>
      </section>

      {/* Values */}
      <section className="about-values">
        <div className="about-values-heading">
          <span className="about-label">OUR COMMITMENT</span>
          <h2>Growing Together Through Education</h2>
          <p>
            We encourage students to become confident learners
            and responsible members of society.
          </p>
        </div>

        <div className="about-values-grid">
          {values.map((item) => (
            <div className="about-value-item" key={item.title}>
              <div className="about-value-icon">
                {item.icon}
              </div>

              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Banner */}
      <section className="about-bottom-banner">
        <div>
          <span>BUILDING A BRIGHTER FUTURE</span>
          <h2>Every Child Deserves a Chance to Shine.</h2>
          <p>
            Start your child's educational journey with
            Bab-ul-Ilm School.
          </p>
        </div>

        <Link to="/admissions" className="home-gold-button">
          Admission Information
        </Link>
      </section>

    </div>
  )
}

export default About
