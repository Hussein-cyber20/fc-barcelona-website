import React from 'react';

const fixtures = [
  { date: 'May 24, 2026', home: 'Valencia', away: 'FC Barcelona', competition: 'La Liga', venue: 'Mestalla' },
  { date: 'May 31, 2026', home: 'FC Barcelona', away: 'Getafe', competition: 'La Liga', venue: 'Camp Nou' },
  { date: 'Jun 7, 2026', home: 'FC Barcelona', away: 'PSG', competition: 'Champions League', venue: 'Camp Nou' },
  { date: 'Jun 14, 2026', home: 'Villarreal', away: 'FC Barcelona', competition: 'La Liga', venue: 'El Madrigal' },
  { date: 'Jun 21, 2026', home: 'FC Barcelona', away: 'Real Sociedad', competition: 'La Liga', venue: 'Camp Nou' },
];

function Fixtures() {
  return (
    <>
      <h2 className="page-title">Upcoming Fixtures</h2>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Home</th>
              <th>Away</th>
              <th>Competition</th>
              <th>Venue</th>
            </tr>
          </thead>
          <tbody>
            {fixtures.map((f, i) => (
              <tr key={i}>
                <td>{f.date}</td>
                <td style={{ fontWeight: f.home === 'FC Barcelona' ? 'bold' : 'normal' }}>{f.home}</td>
                <td style={{ fontWeight: f.away === 'FC Barcelona' ? 'bold' : 'normal' }}>{f.away}</td>
                <td>
                  <span style={{
                    background: f.competition === 'Champions League' ? '#004d98' : '#a50044',
                    color: 'white',
                    padding: '2px 10px',
                    borderRadius: '12px',
                    fontSize: '0.8rem',
                  }}>
                    {f.competition}
                  </span>
                </td>
                <td>{f.venue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <footer className="footer">
        <p>© 2026 FC Barcelona Fan Site · Created by Hussein Bawab · Built with React</p>
      </footer>
    </>
  );
}

export default Fixtures;
