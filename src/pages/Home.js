import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero" style={{
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(/images/CAMP%20nou%20stadium.jpeg)',
      }}>
        <h1>FC Barcelona</h1>
        <p>More Than A Club — Més que un club</p>
        <Link to="/squad" className="hero-btn">Meet the Squad →</Link>
      </section>

      {/* Quick Info Section */}
      <section style={{ background: 'white', padding: '60px 40px', textAlign: 'center' }}>
        <h2 style={{ color: '#004d98', fontSize: '1.8rem', marginBottom: '12px' }}>
          Welcome to FC Barcelona Fan Site
        </h2>
        <p style={{ color: '#555', maxWidth: '700px', margin: '0 auto', lineHeight: '1.8', fontSize: '1.05rem' }}>
          Explore the squad, fixtures, history, and gallery of one of the greatest
          football clubs in the world. Built with passion by a Barça fan.
        </p>

        {/* Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '24px',
          maxWidth: '800px',
          margin: '50px auto 0',
        }}>
          {[
            { num: '27', label: 'La Liga Titles' },
            { num: '5', label: 'Champions Leagues' },
            { num: '31', label: 'Copa del Rey Titles' },
            { num: '1899', label: 'Founded' },
          ].map((item) => (
            <div key={item.label} style={{
              background: '#004d98',
              color: 'white',
              borderRadius: '10px',
              padding: '24px',
            }}>
              <div style={{ fontSize: '2.2rem', fontWeight: 'bold', color: '#edbb00' }}>{item.num}</div>
              <div style={{ fontSize: '0.9rem', marginTop: '6px' }}>{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 FC Barcelona Fan Site · Created by Hussein Bawab · Built with React</p>
      </footer>
    </>
  );
}

export default Home;
