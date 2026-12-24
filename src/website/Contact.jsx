
import { useState } from 'react'
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiSend,
  FiClock,
  FiCheckCircle,
} from 'react-icons/fi'

function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    message: '',
  })

  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })

    setSuccess(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    try {
      const messages = JSON.parse(
        localStorage.getItem('babUlIlmContactMessages') || '[]'
      )

      messages.push({
        ...form,
        id: Date.now(),
        createdAt: new Date().toISOString(),
      })

      localStorage.setItem(
        'babUlIlmContactMessages',
        JSON.stringify(messages)
      )

      setForm({
        name: '',
        phone: '',
        message: '',
      })

      setSuccess(true)
    } catch (error) {
      alert('Unable to save your message. Please try again.')
    }
  }

  return (
    <div className="contact-page">
      <section className="contact-banner">
        <div className="contact-banner-content">
          <span>WE WOULD LOVE TO HEAR FROM YOU</span>
          <h1>Get in <strong>Touch</strong></h1>
          <p>
            Have a question about admissions or school activities?
            Our team is here to help you.
          </p>
        </div>
      </section>

      <section className="contact-main">
        <div className="contact-heading">
          <span>CONTACT OUR SCHOOL</span>
          <h2>Let's Start a Conversation</h2>
          <p>
            Reach out to Bab-ul-Ilm School for information,
            guidance and admissions enquiries.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-information">
            <div className="contact-info-heading">
              <span>GET IN TOUCH</span>
              <h2>We Are Here to Help</h2>
              <p>
                Connect with our school office. We will be happy
                to assist you with your questions.
              </p>
            </div>

            <div className="contact-details">
              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <FiMapPin />
                </div>
                <div>
                  <h3>School Address</h3>
                  <p>Punjab, Pakistan</p>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <FiPhone />
                </div>
                <div>
                  <h3>Phone Number</h3>
                  <p>School phone number will be added here</p>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <FiMail />
                </div>
                <div>
                  <h3>Email Address</h3>
                  <p>School email will be added here</p>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <FiClock />
                </div>
                <div>
                  <h3>Office Hours</h3>
                  <p>School timings will be announced here</p>
                </div>
              </div>
            </div>

            <div className="contact-bottom-note">
              <h3>Bab-ul-Ilm School</h3>
              <p>
                Building a better future through quality education,
                care and guidance.
              </p>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <div className="contact-form-heading">
              <span>SEND AN ENQUIRY</span>
              <h2>Send Us a Message</h2>
              <p>Fill in the details below and share your question.</p>
            </div>

            {success && (
              <div className="contact-success">
                <FiCheckCircle />
                <span>Your message has been saved successfully!</span>
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />

              <label htmlFor="contact-phone">Phone Number</label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="03XXXXXXXXX"
                pattern="[0-9+\-\s]{10,15}"
                title="Please enter a valid phone number"
                required
              />

              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                value={form.message}
                onChange={handleChange}
                placeholder="How can we help you?"
                required
              />

              <button type="submit" className="contact-submit">
                Send Message <FiSend />
              </button>
            </form>

            <p className="contact-form-footer">
              Thank you for connecting with Bab-ul-Ilm School.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
