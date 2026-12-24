
import { useState } from 'react'
import {
  FiCheckCircle,
  FiSend,
  FiBookOpen,
  FiFileText,
  FiUsers,
  FiArrowRight,
} from 'react-icons/fi'
import { Link } from 'react-router-dom'

function Admissions() {
  const [form, setForm] = useState({
    studentName: '',
    fatherName: '',
    className: '',
    phone: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setSubmitted(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    try {
      const oldInquiries = JSON.parse(
        localStorage.getItem('babUlIlmAdmissionInquiries') || '[]'
      )

      const newInquiry = {
        ...form,
        id: Date.now(),
        createdAt: new Date().toISOString(),
      }

      localStorage.setItem(
        'babUlIlmAdmissionInquiries',
        JSON.stringify([...oldInquiries, newInquiry])
      )

      setSubmitted(true)

      setForm({
        studentName: '',
        fatherName: '',
        className: '',
        phone: '',
        message: '',
      })
    } catch (error) {
      alert('Unable to save inquiry. Please try again.')
    }
  }

  const steps = [
    'Submit the admission inquiry.',
    'Visit the school office.',
    'Complete the admission form.',
    'Submit the required documents.',
    'Confirm admission with the school office.',
  ]

  return (
    <div className="inner-page premium-admissions">

      {/* Banner */}
      <section className="admissions-banner">
        <div>
          <span>JOIN BAB-UL-ILM SCHOOL</span>
          <h1>Admissions</h1>
          <p>
            Give your child the opportunity to learn, grow
            and build a brighter future.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="admissions-intro">
        <div>
          <span className="admissions-label">WELCOME TO OUR SCHOOL</span>
          <h2>Begin Your Child's Educational Journey</h2>
          <p>
            We welcome parents who are looking for a supportive
            learning environment for their children. Submit an
            admission inquiry and our school office can guide
            you through the next steps.
          </p>

          <div className="admissions-benefits">
            <div>
              <FiBookOpen />
              <span>Quality Learning</span>
            </div>
            <div>
              <FiUsers />
              <span>Student Development</span>
            </div>
            <div>
              <FiCheckCircle />
              <span>Supportive Environment</span>
            </div>
          </div>
        </div>

        <div className="admissions-image">
          <img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1000"
            alt="Students in a classroom"
          />
        </div>
      </section>

      {/* Admission Process and Form */}
      <section className="admissions-main">

        <div className="admissions-process">
          <span className="admissions-label">HOW TO APPLY</span>
          <h2>Admission Process</h2>
          <p>
            Follow these simple steps to complete your child's
            admission process.
          </p>

          <div className="admissions-step-list">
            {steps.map((step, index) => (
              <div className="admissions-step" key={step}>
                <div className="admissions-step-number">
                  0{index + 1}
                </div>

                <p>{step}</p>
              </div>
            ))}
          </div>

          <div className="admissions-note">
            <FiFileText />
            <div>
              <strong>Important Information</strong>
              <p>
                Submitting this inquiry does not confirm admission.
                Final admission is completed through the school office.
              </p>
            </div>
          </div>

          <Link to="/contact" className="admissions-contact-link">
            Need Help? Contact Us <FiArrowRight />
          </Link>
        </div>

        <div className="admissions-form-wrapper">
          <div className="admissions-form-heading">
            <span className="admissions-label">TAKE THE FIRST STEP</span>
            <h2>Admission Inquiry Form</h2>
            <p>Fill in the information below to submit your inquiry.</p>
          </div>

          {submitted && (
            <div className="admissions-success">
              <FiCheckCircle />
              <div>
                <strong>Inquiry Submitted Successfully!</strong>
                <p>Your inquiry has been saved on this device.</p>
              </div>
            </div>
          )}

          <form className="premium-admission-form" onSubmit={handleSubmit}>
            <div className="admissions-input-group">
              <label>Student Name *</label>
              <input
                name="studentName"
                value={form.studentName}
                onChange={handleChange}
                placeholder="Enter student full name"
                required
              />
            </div>

            <div className="admissions-input-group">
              <label>Father Name *</label>
              <input
                name="fatherName"
                value={form.fatherName}
                onChange={handleChange}
                placeholder="Enter father's name"
                required
              />
            </div>

            <div className="admissions-input-group">
              <label>Applying for Class *</label>
              <select
                name="className"
                value={form.className}
                onChange={handleChange}
                required
              >
                <option value="">Select class</option>
                {[
                  'Playgroup',
                  'Nursery',
                  'Prep',
                  'Class 1',
                  'Class 2',
                  'Class 3',
                  'Class 4',
                  'Class 5',
                  'Class 6',
                  'Class 7',
                  'Class 8',
                  'Class 9',
                  'Class 10',
                ].map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="admissions-input-group">
              <label>Contact Number *</label>
              <input
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="03XXXXXXXXX"
                pattern="[0-9+\-\s]{10,15}"
                title="Please enter a valid contact number"
                required
              />
            </div>

            <div className="admissions-input-group full-width">
              <label>Message (Optional)</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Write any additional information..."
                rows="4"
              />
            </div>

            <button type="submit" className="admissions-submit">
              Submit Admission Inquiry <FiSend />
            </button>
          </form>
        </div>

      </section>

      {/* Bottom CTA */}
      <section className="admissions-bottom">
        <div>
          <span>YOUR CHILD'S FUTURE MATTERS</span>
          <h2>Let's Build a Brighter Tomorrow Together.</h2>
        </div>

        <Link to="/contact" className="home-gold-button">
          Contact School
        </Link>
      </section>

    </div>
  )
}

export default Admissions
