
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FiBookOpen,
  FiArrowRight,
  FiChevronDown,
  FiCheckCircle,
  FiAward,
  FiMonitor,
  FiUsers,
} from 'react-icons/fi'

function Academics() {
  const [selectedClass, setSelectedClass] = useState(null)

  const classes = [
    { name: 'Playgroup', detail: 'Early childhood learning through basic activities, interaction and play.' },
    { name: 'Nursery', detail: 'Developing language, counting, recognition and basic classroom skills.' },
    { name: 'Prep', detail: 'Preparing young learners for primary education with foundational concepts.' },
    { name: 'Class 1', detail: 'Building reading, writing, mathematics and communication skills.' },
    { name: 'Class 2', detail: 'Strengthening basic concepts through regular learning and practice.' },
    { name: 'Class 3', detail: 'Developing understanding, independent learning and problem-solving.' },
    { name: 'Class 4', detail: 'Improving subject knowledge and academic confidence.' },
    { name: 'Class 5', detail: 'Building a stronger foundation for middle-level education.' },
    { name: 'Class 6', detail: 'Expanding subject knowledge and independent study habits.' },
    { name: 'Class 7', detail: 'Encouraging analytical thinking and deeper understanding.' },
    { name: 'Class 8', detail: 'Preparing students for secondary-level academic studies.' },
    { name: 'Class 9', detail: 'Developing subject-focused knowledge for secondary education.' },
    { name: 'Class 10', detail: 'Supporting students in preparing for their secondary examinations.' },
  ]

  const subjects = [
    'English',
    'Urdu',
    'Mathematics',
    'Science',
    'Islamiyat',
    'Social Studies',
    'Computer Studies',
  ]

  return (
    <div className="inner-page premium-academics">

      {/* Banner */}
      <section className="academics-banner">
        <div>
          <span>LEARNING FOR A BRIGHTER FUTURE</span>
          <h1>Our Academics</h1>
          <p>
            Building knowledge, skills and confidence at every
            stage of education.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="academics-intro">
        <div>
          <span className="academics-label">ACADEMIC EXCELLENCE</span>
          <h2>A Strong Foundation for Every Student</h2>
          <p>
            At Bab-ul-Ilm School, we focus on helping students
            develop strong academic foundations through learning,
            practice and regular progress.
          </p>
          <p>
            Our academic structure supports children from early
            education to secondary classes.
          </p>
        </div>

        <div className="academics-intro-image">
          <img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1000"
            alt="Students studying in classroom"
          />
        </div>
      </section>

      {/* Classes */}
      <section className="academics-classes">
        <div className="academics-heading">
          <span className="academics-label">OUR CLASSES</span>
          <h2>Educational Levels</h2>
          <p>
            Explore the different academic levels offered at
            Bab-ul-Ilm School.
          </p>
        </div>

        <div className="academics-class-grid">
          {classes.map((item, index) => (
            <div
              className={`academics-class-card ${
                selectedClass === index ? 'active' : ''
              }`}
              key={item.name}
            >
              <div className="academics-class-number">
                {String(index + 1).padStart(2, '0')}
              </div>

              <div className="academics-class-icon">
                <FiBookOpen />
              </div>

              <h3>{item.name}</h3>

              {selectedClass === index && (
                <p className="academics-class-detail">
                  {item.detail}
                </p>
              )}

              <button
                type="button"
                onClick={() =>
                  setSelectedClass(
                    selectedClass === index ? null : index
                  )
                }
              >
                {selectedClass === index ? 'Show Less' : 'Learn More'}
                <FiChevronDown
                  className={
                    selectedClass === index ? 'academics-rotate' : ''
                  }
                />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Subjects */}
      <section className="academics-subjects">
        <div className="academics-subject-content">
          <span className="academics-label">OUR CURRICULUM</span>
          <h2>Subjects We Teach</h2>
          <p>
            Students study a range of subjects designed to develop
            their knowledge and understanding.
          </p>

          <div className="academics-subject-grid">
            {subjects.map((subject) => (
              <div className="academics-subject-item" key={subject}>
                <FiCheckCircle />
                {subject}
              </div>
            ))}
          </div>
        </div>

        <div className="academics-subject-image">
          <img
            src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=900"
            alt="Books and study material"
          />
        </div>
      </section>

      {/* Learning Approach */}
      <section className="academics-approach">
        <div className="academics-heading">
          <span className="academics-label">OUR APPROACH</span>
          <h2>Learning Beyond Books</h2>
          <p>
            We encourage students to grow academically and
            personally in a supportive environment.
          </p>
        </div>

        <div className="academics-approach-grid">
          <div>
            <FiUsers />
            <h3>Student Development</h3>
            <p>Encouraging confidence, participation and teamwork.</p>
          </div>

          <div>
            <FiMonitor />
            <h3>Practical Learning</h3>
            <p>Connecting classroom knowledge with practical skills.</p>
          </div>

          <div>
            <FiAward />
            <h3>Academic Progress</h3>
            <p>Supporting learning through practice and assessment.</p>
          </div>
        </div>
      </section>

      {/* Admission */}
      <section className="academics-admission">
        <div>
          <span>START YOUR JOURNEY</span>
          <h2>Ready to Join Bab-ul-Ilm School?</h2>
          <p>
            Contact us to learn more about classes and admissions.
          </p>
        </div>

        <Link to="/admissions" className="home-gold-button">
          Admission Information <FiArrowRight />
        </Link>
      </section>

    </div>
  )
}

export default Academics
