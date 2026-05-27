import React from 'react';
import { Link } from 'react-router-dom';
import players from '../data/players';

function Squad() {
  return (
    <>
      <h2 className="page-title">Our Squad 2026–2027</h2>
      <div className="squad-grid">
        {players.map((player) => (
          <Link to={`/player/${player.slug}`} className="player-link" key={player.slug}>
            <div className="player-card">
              <img src={player.image} alt={player.name} />
              <h3>{player.name}</h3>
              <p>{player.position}</p>
              <span>#{player.number}</span>
            </div>
          </Link>
        ))}
      </div>

      <footer className="footer">
        <p>© 2026 FC Barcelona Fan Site · Created by Hussein Bawab · Built with React</p>
      </footer>
    </>
  );
}

export default Squad;
