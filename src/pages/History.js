import React from 'react';

const trophies = [
  { count: '🏆 27', label: 'La Liga Titles' },
  { count: '🏆 5', label: 'Champions League' },
  { count: '🏆 31', label: 'Copa del Rey' },
  { count: '🏆 3', label: 'Club World Cup' },
];

function History() {
  return (
    <>
      <h2 className="page-title">Club History</h2>

      <div className="history-container">

        <div className="history-text">
          <h3>The Beginning</h3>
          <p>
            FC Barcelona was founded on November 29, 1899, by a group of Swiss,
            English and Catalan footballers led by Joan Gamper. The club quickly
            became a symbol of Catalan culture and identity.
          </p>

          <h3>Growing Legacy</h3>
          <p>
            Throughout the 20th century, Barcelona grew into one of the most
            iconic clubs in the world. The club survived the Spanish Civil War
            and became a symbol of resistance and pride for Catalonia.
          </p>

          <h3>The Golden Era</h3>
          <p>
            The late 2000s saw Barcelona dominate world football under Pep
            Guardiola, with legends like Messi, Xavi, and Iniesta winning
            back-to-back Champions League titles in 2009 and 2011.
          </p>

          <h3>Today</h3>
          <p>
            Barcelona continues to compete at the highest level, developing
            young talents like Lamine Yamal through their famous La Masia
            academy, staying true to their motto — Més que un club.
          </p>
        </div>

        <div className="trophies">
          <h3>Major Trophies</h3>
          <div className="trophy-grid">
            {trophies.map((t) => (
              <div className="trophy-card" key={t.label}>
                <h4>{t.count}</h4>
                <p>{t.label}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      <footer className="footer">
        <p>© 2026 FC Barcelona Fan Site · Created by Hussein Bawab · Built with React</p>
      </footer>
    </>
  );
}

export default History;
