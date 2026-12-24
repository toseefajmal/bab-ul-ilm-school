
import { Link } from 'react-router-dom'
import {
  FiShield,
  FiUsers,
  FiBookOpen,
  FiArrowRight,
} from 'react-icons/fi'

function PortalLogin() {
  const portals = [
    {
      title: 'Admin Login',
      description: 'Manage school activities, students, teachers, fees and results.',
      icon: FiShield,
      link: '/admin',
      role: 'ADMINISTRATION',
    },
    {
      title: 'Teacher Login',
      description: 'Manage attendance, student marks and academic activities.',
      icon: FiUsers,
      link: '/teacher-login',
      role: 'TEACHING STAFF',
    },
    {
      title: 'Student Login',
      description: 'View attendance, subject-wise marks and examination results.',
      icon: FiBookOpen,
      link: '/student-login',
      role: 'STUDENT PORTAL',
    },
  ]

  return (
    <div className="school-portal-page">
      <section className="school-portal-hero">
        <span>BAB-UL-ILM SCHOOL</span>
        <h1>Welcome to Your <strong>Portal</strong></h1>
        <p>Select your account type to continue to your school dashboard.</p>
      </section>

      <section className="school-portal-section">
        <div className="school-portal-heading">
          <span>PORTAL ACCESS</span>
          <h2>Select Your Login</h2>
          <p>Choose your role to access the appropriate portal.</p>
        </div>

        <div className="school-portal-grid">
          {portals.map((portal) => {
            const Icon = portal.icon

            return (
              <div className="school-portal-card" key={portal.title}>
                <div className="school-portal-icon">
                  <Icon />
                </div>

                <span className="school-portal-role">{portal.role}</span>

                <h2>{portal.title}</h2>

                <p>{portal.description}</p>

                <Link to={portal.link} className="school-portal-button">
                  {portal.title}
                  <FiArrowRight />
                </Link>
              </div>
            )
          })}
        </div>

        <p className="school-portal-help">
          Having trouble accessing your account? Please contact school administration.
        </p>
      </section>
    </div>
  )
}

export default PortalLogin
