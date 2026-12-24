
import { useState } from 'react'
import {
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiImage,
} from 'react-icons/fi'

function Gallery() {
  const images = [
    {
      url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200',
      title: 'Classroom Learning',
      category: 'Education',
    },
    {
      url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200',
      title: 'Student Education',
      category: 'Students',
    },
    {
      url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1200',
      title: 'School Environment',
      category: 'Campus',
    },
    {
      url: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1200',
      title: 'Group Learning',
      category: 'Activities',
    },
    {
      url: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1200',
      title: 'School Activities',
      category: 'Students',
    },
    {
      url: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=1200',
      title: 'Learning Together',
      category: 'Education',
    },
  ]

  const [selectedImage, setSelectedImage] = useState(null)

  const showPrevious = () => {
    setSelectedImage((current) =>
      current === 0 ? images.length - 1 : current - 1
    )
  }

  const showNext = () => {
    setSelectedImage((current) =>
      current === images.length - 1 ? 0 : current + 1
    )
  }

  return (
    <div className="gallery-page">
      <section className="gallery-banner">
        <div className="gallery-banner-content">
          <span>CAPTURING SCHOOL LIFE</span>
          <h1>Our School <strong>Gallery</strong></h1>
          <p>
            Explore the memorable moments, learning experiences
            and activities that make our school special.
          </p>
        </div>
      </section>

      <section className="gallery-section">
        <div className="gallery-heading">
          <span>OUR MEMORIES</span>
          <h2>Life at Bab-ul-Ilm</h2>
          <p>
            Every picture tells a story of learning, friendship
            and growth.
          </p>
        </div>

        <div className="gallery-grid">
          {images.map((image, index) => (
            <button
              className="gallery-card"
              key={image.title}
              onClick={() => setSelectedImage(index)}
              type="button"
            >
              <div className="gallery-image">
                <img src={image.url} alt={image.title} />
                <div className="gallery-image-overlay">
                  <FiImage />
                </div>
              </div>

              <div className="gallery-card-info">
                <span>{image.category}</span>
                <h3>{image.title}</h3>
              </div>
            </button>
          ))}
        </div>

        <div className="gallery-note">
          <p>
            These are sample photographs. Actual Bab-ul-Ilm
            school pictures can be added here later.
          </p>
        </div>
      </section>

      {selectedImage !== null && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="gallery-close"
            onClick={() => setSelectedImage(null)}
            type="button"
            aria-label="Close image"
          >
            <FiX />
          </button>

          <button
            className="gallery-prev"
            onClick={(e) => {
              e.stopPropagation()
              showPrevious()
            }}
            type="button"
            aria-label="Previous image"
          >
            <FiChevronLeft />
          </button>

          <div
            className="gallery-lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[selectedImage].url}
              alt={images[selectedImage].title}
            />
            <h3>{images[selectedImage].title}</h3>
            <span>
              {selectedImage + 1} / {images.length}
            </span>
          </div>

          <button
            className="gallery-next"
            onClick={(e) => {
              e.stopPropagation()
              showNext()
            }}
            type="button"
            aria-label="Next image"
          >
            <FiChevronRight />
          </button>
        </div>
      )}
    </div>
  )
}

export default Gallery
