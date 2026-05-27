import React, { useState } from 'react';

const galleryItems = [
  {
    id: 1,
    src: '/images/CAMP nou stadium.jpeg',
    alt: 'Camp Nou Stadium',
    caption: 'Camp Nou Stadium',
  },
  {
    id: 2,
    src: '/images/inside camp nou.jpg',
    alt: 'Inside Camp Nou',
    caption: 'Inside Camp Nou',
  },
  {
    id: 3,
    src: '/images/Celebration.jpg',
    alt: 'Team Celebration',
    caption: 'Championship Celebration',
  },
  {
    id: 4,
    src: '/images/yamal action.jpeg',
    alt: 'Lamine Yamal',
    caption: 'Lamine Yamal in Action',
  },
  {
    id: 5,
    src: '/images/pedri action.jpg',
    alt: 'Pedri',
    caption: 'Pedri in Action',
  },
  {
    id: 6,
    src: '/images/raphinha action.jpeg',
    alt: 'Raphinha',
    caption: 'Raphinha Scoring',
  },
];

function Gallery() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <>
      <h2 className="page-title">Gallery</h2>

      <div className="gallery-grid">
        {galleryItems.map((item) => (
          <div
            className="gallery-item"
            key={item.id}
            onClick={() => setLightbox(item)}
          >
            <img src={item.src} alt={item.alt} />
            <p>{item.caption}</p>
          </div>
        ))}
      </div>

      {lightbox && (
        <div className="lightbox-overlay" onClick={() => setLightbox(null)}>
          <button className="lightbox-close" onClick={() => setLightbox(null)}>×</button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      <footer className="footer">
        <p>© 2026 FC Barcelona Fan Site · Created by Hussein Bawab · Built with React</p>
      </footer>
    </>
  );
}

export default Gallery;
