
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FiBookOpen,
  FiUsers,
  FiAward,
  FiMonitor,
  FiArrowRight,
  FiCheckCircle,
  FiHeart,
  FiChevronDown,
} from 'react-icons/fi'

function Home() {
  const [expandedCard, setExpandedCard] = useState(null)

  const facilities = [
    {
      icon: <FiBookOpen />,
      title: 'Quality Education',
      text: 'A strong academic foundation for lifelong success.',
      details:
        'We focus on building strong concepts, improving understanding and helping students develop effective learning habits.',
    },
    {
      icon: <FiUsers />,
      title: 'Experienced Teachers',
      text: 'Dedicated teachers with personal attention.',
      details:
        'Our teachers guide students with care, encourage classroom participation and support their individual learning needs.',
    },
    {
      icon: <FiMonitor />,
      title: 'Modern Learning',
      text: 'Computer education for a digital future.',
      details:
        'Students are encouraged to develop practical skills, explore technology and understand the digital world.',
    },
    {
      icon: <FiAward />,
      title: 'Character Building',
      text: 'Discipline, respect and positive values.',
      details:
        'We encourage honesty, responsibility, respect and good manners to help students become responsible individuals.',
    },
  ]

  return (
    <>
      {/* Hero */}
      <section className="home-hero premium-hero">
        <div className="home-hero-content">
          <div className="home-hero-text">
            <span className="home-tag">★ WELCOME TO BAB-UL-ILM SCHOOL</span>

            <h1>
              A Better Beginning
              <span>For A Brighter Future.</span>
            </h1>

            <p>
              Every child has the potential to achieve greatness.
              At Bab-ul-Ilm School, we build knowledge, confidence
              and good values for a brighter tomorrow.
            </p>

            <div className="hero-buttons">
              <Link to="/admissions" className="home-gold-button">
                Explore Admissions <FiArrowRight />
              </Link>

              <Link to="/about" className="home-outline-button">
                Discover Our School
              </Link>
            </div>

            <div className="home-trust">
              <FiCheckCircle />
              <div>
                <strong>Learning With Purpose</strong>
                <span>Building knowledge, confidence and character</span>
              </div>
            </div>
          </div>

          <div className="home-hero-photo">
            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200"
              alt="Students learning in classroom"
            />
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="home-highlights">
        <div>
          <FiBookOpen />
          <section>
            <strong>Academic Excellence</strong>
            <span>Learning with understanding</span>
          </section>
        </div>

        <div>
          <FiUsers />
          <section>
            <strong>Student Development</strong>
            <span>Growth beyond classrooms</span>
          </section>
        </div>

        <div>
          <FiHeart />
          <section>
            <strong>Positive Environment</strong>
            <span>Care, respect and discipline</span>
          </section>
        </div>
      </section>

      {/* About */}
      <section className="home-about">
        <div className="home-about-image">
          <img
            src="https://images.unsplash.com/photo-1562774053-701939374585?w=1000"
            alt="School building"
          />

          <div className="home-image-label">
            <FiAward />
            <span>Excellence in Education</span>
          </div>
        </div>

        <div className="home-about-text">
          <span className="home-section-label">ABOUT OUR SCHOOL</span>

          <h2>Welcome to Bab-ul-Ilm School</h2>

          <p>
            A place where young minds discover their abilities,
            develop confidence and prepare for a successful future.
          </p>

          <p>
            Bab-ul-Ilm School aims to provide students with a
            supportive learning environment. We believe that
            quality education, discipline and positive values
            are the foundation of success.
          </p>

          <div className="home-check-list">
            <span><FiCheckCircle /> Qualified Teachers</span>
            <span><FiCheckCircle /> Modern Learning</span>
            <span><FiCheckCircle /> Positive Environment</span>
            <span><FiCheckCircle /> Student Development</span>
          </div>

          <Link to="/about" className="home-gold-button">
            Learn More <FiArrowRight />
          </Link>
        </div>
      </section>

      {/* Facilities */}
      <section className="home-facilities">
        <div className="home-heading">
          <span className="home-section-label">WHY CHOOSE US</span>
          <h2>Growing Through Quality Education</h2>
          <p>
            We focus on the knowledge, skills and values that help
            students succeed in every stage of life.
          </p>
        </div>

        <div className="home-facility-grid">
          {facilities.map((item, index) => (
            <div className="home-facility-card" key={item.title}>
              <div className="home-facility-top">
                <div className="home-facility-icon">{item.icon}</div>
                <span>0{index + 1}</span>
              </div>

              <h3>{item.title}</h3>
              <p>{item.text}</p>

              {expandedCard === index && (
                <div className="facility-extra">
                  {item.details}
                </div>
              )}

              <button
                type="button"
                className="facility-learn-button"
                onClick={() =>
                  setExpandedCard(
                    expandedCard === index ? null : index
                  )
                }
              >
                {expandedCard === index ? 'Show Less' : 'Learn More'}

                <FiChevronDown
                  className={
                    expandedCard === index ? 'rotate-chevron' : ''
                  }
                />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Admission */}
      <section className="home-admission">
        <div>
          <span>ADMISSIONS OPEN</span>
          <h2>Give Your Child the Right Start.</h2>
          <p>
            Take the first step towards a brighter future.
            Contact Bab-ul-Ilm School for admission information.
          </p>
        </div>

        <Link to="/admissions" className="home-gold-button">
          Apply for Admission <FiArrowRight />
        </Link>
      </section>
    </>
  )
}

export default Home
