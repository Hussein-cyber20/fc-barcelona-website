# FC Barcelona Fan Website

A React-based fan site for FC Barcelona. Shows the squad, upcoming matches, club history, and some photos. Built as a school project.

## What's in here?

- **Home** — A landing page with club info and statistics
- **Squad** — All the players in grid format
- **Player pages** — Click a player to see more details
- **Fixtures** — The upcoming match schedule
- **History** — Old stuff about the club and trophies
- **Gallery** — Pictures with a lightbox viewer
- **About** — Info about me and a contact form

## Tech I used

- React 18.2.0 (core framework)
- React Router 6.22.0 (for navigation between pages)
- CSS Grid and Flexbox (for responsive layout)
- CSS3 (styling and animations)
- GitHub Pages (to host it)

## How to run it

Need Node.js v16+ and npm installed.

```bash
git clone https://github.com/YOUR_USERNAME/fc-barcelona-website.git
cd fc-barcelona-website
npm install
npm start
```

It'll open at http://localhost:3000

To build it for production:
```bash
npm run build
```

## Screenshots of the UI

### 1. Home Page
The landing page with hero section and club statistics.

![Home Page](./screenshots/home.png)

**Features:**
- Large hero image showing Camp Nou stadium
- Club name "FC BARCELONA" in large yellow text
- Motto: "More Than A Club — Més que un club"
- "Meet the Squad" call-to-action button
- Responsive design that works on all devices

---

### 2. Squad Page
Grid display of all players with photos and details.

![Squad Page](./screenshots/squad.png)

**Features:**
- Page title: "Our Squad 2026–2027"
- Grid layout of player cards (4 columns on desktop)
- Each card shows:
  - Player photo
  - Player name (Joan Garcia, Wojciech Szczęsny, Pau Cubarsí, Alejandro Balde, etc.)
  - Position (Goalkeeper, Defender, Midfielder)
  - Jersey number (#1, #13, #2, #3, etc.)
- Clickable cards to view player details

---

### 3. Fixtures Page
Upcoming match schedule in table format.

![Fixtures Page](./screenshots/fixtures.png)

**Features:**
- Page title: "Upcoming Fixtures"
- Table with columns:
  - Date (May 24, 2026 - Jun 21, 2026)
  - Home team
  - Away team (FC Barcelona listed as opponent)
  - Competition (La Liga, Champions League badges)
  - Venue (Camp Nou, Mestalla, El Madrigal)
- Color-coded competition badges (La Liga in maroon, Champions League in blue)
- 5 upcoming matches displayed

---

### 4. History Page
Club history with timeline and major trophies.

![History Page](./screenshots/history.png)

**Features:**
- Page title: "Club History"
- Historical sections:
  - **The Beginning** - Founded November 29, 1899
  - **Growing Legacy** - 20th century growth and Spanish Civil War
  - **The Golden Era** - Early 2000s dominance with Pep Guardiola, Messi, Xavi, Iniesta
  - **Today** - Current era with La Masia development
- **Major Trophies** section showing:
  - 27 La Liga Titles (🏆)
  - 5 Champions League titles (🏆)
  - 31 Copa del Rey Titles (🏆)
  - 3 Club World Cup (🏆)

---

### 5. Gallery Page
Photo gallery with team and stadium photos.

![Gallery Page](./screenshots/gallery.png)

**Features:**
- Page title: "Gallery"
- Grid layout of 6 photos (3 columns on desktop, responsive)
- Photos include:
  - Camp Nou Stadium (aerial view)
  - Inside Camp Nou (field view)
  - Championship Celebration (team photo)
  - Lamine Yamal in Action (player action shot)
  - Pedri in Action (player with ball)
  - Raphinha Scoring (goal celebration)
- Each photo has a caption
- Responsive grid layout

---

### 6. About Page
Project and developer information.

![About Page](./screenshots/about.png)

**Features:**
- Page title: "About & Contact"
- **About This Website** section:
  - Project description
  - Built as university web development project
  - Originally HTML/CSS, upgraded to React
  - Features: routing, responsive design, component-based architecture
  - Disclaimer: fan-created, not affiliated with FC Barcelona
- **About the Developer** section:
  - Developer name: Hussein Bawab
  - Skills demonstrated:
    - ReactJS — component-based UI development
    - React Router — multi-page navigation (SPA)
    - Responsive Design — mobile & desktop layouts
    - CSS — styling, grid, flexbox
    - Git & GitHub — version control and deployment

---

## Putting it on GitHub Pages
https://github.com/Hussein-cyber20/fc-barcelona-website
```bash
npm install --save-dev gh-pages
```

Then add this to your `package.json`:
```json
"homepage": "",
"predeploy": "npm run build",
"deploy": "gh-pages -d build"
```

Then run:
```bash
npm run deploy
```

## Project Structure

```
fc-barcelona-website/
├── public/
│   ├── index.html
│   └── images/
│       ├── CAMP nou stadium.jpeg
│       ├── Joan Garcia.jpg
│       ├── szczesny.png
│       └── [other player images]
├── src/
│   ├── components/
│   │   └── Navbar.js
│   ├── pages/
│   │   ├── Home.js
│   │   ├── Squad.js
│   │   ├── PlayerProfile.js
│   │   ├── Fixtures.js
│   │   ├── History.js
│   │   ├── Gallery.js
│   │   └── About.js
│   ├── data/
│   │   └── players.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
├── package-lock.json
└── README.md
```

## Notes

This started as a plain HTML/CSS thing for class. I redid it in React to learn routing and components. The main features are:

- **Component-based architecture** using functional React components
- **Client-side routing** with React Router for fast navigation
- **Responsive design** that works on all devices
- **Centralized data** for players (easy to update)
- **Hamburger menu** for mobile navigation



## Made by

Hussein Bawab 


