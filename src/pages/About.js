import React, { useState } from 'react';

function About() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app this would send to a backend / email API
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <>
      <h2 className="page-title">About & Contact</h2>

      <div className="about-container">

        {/* About the site */}
        <div className="about-card">
          <h2>About This Website</h2>
          <p>
            This is an FC Barcelona fan website built as a university web development
            project. It showcases information about the club's squad, upcoming fixtures,
            rich history, and a photo gallery.
          </p>
          <p>
            The project was originally built in plain HTML & CSS, then upgraded to
            <strong> React</strong> with routing, responsive design, and component-based
            architecture to meet modern web development standards.
          </p>
          <p>
            All content is fan-created and is not affiliated with or endorsed by
            FC Barcelona.
          </p>
        </div>

        {/* About the developer */}
        <div className="about-card">
          <h2>About the Developer</h2>
          <p>
            Hi, I'm <strong>Hussein Bawab</strong>, a computer science student with a
            passion for web development and football. This project was created as part
            of my Web Development course, demonstrating skills in:
          </p>
          <ul style={{ paddingLeft: '24px', marginTop: '12px', color: '#444', lineHeight: '2' }}>
            <li>ReactJS — component-based UI development</li>
            <li>React Router — multi-page navigation (SPA)</li>
            <li>Responsive Design — mobile & desktop layouts</li>
            <li>CSS — styling, grid, flexbox</li>
            <li>Git & GitHub — version control and deployment</li>
          </ul>
        </div>

        {/* Technologies */}
        <div className="about-card">
          <h2>Technologies Used</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '16px',
            marginTop: '16px',
          }}>
            {['React', 'CSS', 'Responsive Design', 'Git', 'GitHub Pages'].map((tech) => (
              <div key={tech} style={{
                background: '#004d98',
                color: 'white',
                borderRadius: '8px',
                padding: '16px',
                textAlign: 'center',
                fontSize: '0.9rem',
              }}>
                {tech}
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <div className="about-card">
          <h2>Contact Me</h2>
          <p>Have feedback or questions? Send me a message below.</p>

          {submitted ? (
            <p className="form-success" style={{ marginTop: '20px' }}>
              ✅ Message sent! Thank you for reaching out.
            </p>
          ) : (
            <div className="contact-form">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                required
              />
              <textarea
                name="message"
                placeholder="Your Message"
                value={form.message}
                onChange={handleChange}
                required
              />
              <button onClick={handleSubmit}>Send Message</button>
            </div>
          )}
        </div>

      </div>

      <footer className="footer">
        <p>© 2026 FC Barcelona Fan Site · Created by Hussein Bawab · Built with React</p>
      </footer>
    </>
  );
}

export default About;
