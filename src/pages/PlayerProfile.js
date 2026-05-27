import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import players from '../data/players';

function PlayerProfile() {
  const { name } = useParams();
  const player = players.find((p) => p.slug === name);

  if (!player) return <Navigate to="/squad" />;

  return (
    <>
      <div className="profile-wrapper">
        <div className="profile-card">

          <div className="profile-image-container">
            <img src={player.image} alt={player.name} />
          </div>

          <div className="profile-details">
            <span className="player-number">#{player.number}</span>
            <h1 className="player-name">{player.name}</h1>
            <span className="player-pos">{player.position}</span>

            <table className="stats-table">
              <tbody>
                <tr>
                  <td className="label">Nationality</td>
                  <td>{player.nationality}</td>
                </tr>
                <tr>
                  <td className="label">Birth Date</td>
                  <td>{player.birthDate}</td>
                </tr>
                <tr>
                  <td className="label">Contract Until</td>
                  <td>{player.contract}</td>
                </tr>
                <tr>
                  <td className="label">Key Trait</td>
                  <td>{player.trait}</td>
                </tr>
              </tbody>
            </table>

            <p style={{ color: '#444', lineHeight: '1.8' }}>{player.bio}</p>

            <Link to="/squad" className="back-nav">← Back to Squad</Link>
          </div>

        </div>
      </div>

      <footer className="footer">
        <p>© 2026 FC Barcelona Fan Site · Created by Hussein Bawab · Built with React</p>
      </footer>
    </>
  );
}

export default PlayerProfile;
