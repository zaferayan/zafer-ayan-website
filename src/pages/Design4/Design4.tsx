import './Design4.css'

export default function Design4() {
  return (
    <div className="d4">
      {/* NAV */}
      <nav className="d4-nav">
        <div className="d4-nav-brand">Zafer Ayan</div>
        <div className="d4-nav-links">
          <a href="#services">Services</a>
          <a href="#projects">Work</a>
          <a href="#training">Training</a>
          <a href="#blog">Blog</a>
          <a href="#contact" className="d4-nav-cta">Hire Me</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="d4-hero">
        <div className="d4-hero-inner">
          <span className="d4-hero-label">Frontend &amp; React Native Developer</span>
          <h1>
            I Build<br />
            <span className="outline">Apps That</span><br />
            <span className="accent">Ship.</span>
          </h1>
          <p className="d4-hero-body">
            React. TypeScript. Expo. AI. I help startups and teams build
            production-ready mobile and web applications — from first commit
            to App Store.
          </p>
          <div className="d4-hero-actions">
            <button className="d4-btn-brutal">Book a Call</button>
            <button className="d4-btn-ghost">View Projects</button>
          </div>
        </div>
        <span className="d4-hero-side">DEV</span>
      </section>

      {/* STATS */}
      <div className="d4-stats">
        <div className="d4-stat">
          <div className="d4-stat-num">7+</div>
          <div className="d4-stat-label">Years</div>
        </div>
        <div className="d4-stat">
          <div className="d4-stat-num">30+</div>
          <div className="d4-stat-label">Projects</div>
        </div>
        <div className="d4-stat">
          <div className="d4-stat-num">15+</div>
          <div className="d4-stat-label">Mentored</div>
        </div>
        <div className="d4-stat">
          <div className="d4-stat-num">5</div>
          <div className="d4-stat-label">Live Apps</div>
        </div>
      </div>

      {/* SERVICES */}
      <section className="d4-section" id="services">
        <div className="d4-section-header">
          <span className="d4-section-num">01</span>
          <h2 className="d4-section-title">Services</h2>
        </div>
        <div className="d4-services-grid">
          <div className="d4-service-cell">
            <span className="d4-service-tag">Mobile</span>
            <h3>React Native &amp; Expo Apps</h3>
            <p>Cross-platform apps from MVP to App Store. Payments, push, OTA, native perf.</p>
          </div>
          <div className="d4-service-cell">
            <span className="d4-service-tag">Web</span>
            <h3>React Web Applications</h3>
            <p>High-perf SPAs with React + TypeScript. SSR, state management, pixel-perfect.</p>
          </div>
          <div className="d4-service-cell">
            <span className="d4-service-tag">AI</span>
            <h3>AI-Powered Features</h3>
            <p>LLMs, computer vision, automation baked into production apps with great UX.</p>
          </div>
          <div className="d4-service-cell">
            <span className="d4-service-tag">Consulting</span>
            <h3>Technical Consulting</h3>
            <p>Architecture reviews, tech stack picks, code audits for scaling teams.</p>
          </div>
        </div>
      </section>

      {/* STACK */}
      <section className="d4-section">
        <div className="d4-section-header">
          <span className="d4-section-num">02</span>
          <h2 className="d4-section-title">Stack</h2>
        </div>
        <div className="d4-stack-wrap">
          {['React', 'React Native', 'Expo', 'TypeScript', 'Next.js'].map(t => (
            <span key={t} className="d4-stack-item core">{t}</span>
          ))}
          {['Node.js', 'GraphQL', 'REST', 'Firebase', 'Supabase', 'PostgreSQL', 'Redis', 'Git', 'CI/CD', 'Figma', 'Tailwind', 'Zustand', 'Redux', 'Jest', 'Detox'].map(t => (
            <span key={t} className="d4-stack-item">{t}</span>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="d4-section" id="projects">
        <div className="d4-section-header">
          <span className="d4-section-num">03</span>
          <h2 className="d4-section-title">Work</h2>
        </div>
        <div className="d4-projects-list">
          <div className="d4-project-row">
            <span className="d4-project-num">01</span>
            <div className="d4-project-info">
              <h3>AI Fitness Companion</h3>
              <p>React Native + AI workout planning with real-time form correction via device camera.</p>
            </div>
            <div className="d4-project-tech">
              <span className="d4-tech-badge">Expo</span>
              <span className="d4-tech-badge">AI</span>
              <span className="d4-tech-badge">Vision</span>
            </div>
          </div>
          <div className="d4-project-row">
            <span className="d4-project-num">02</span>
            <div className="d4-project-info">
              <h3>E-Commerce Platform</h3>
              <p>Full-stack marketplace with real-time inventory, Stripe, custom CMS. 10K+ DAU.</p>
            </div>
            <div className="d4-project-tech">
              <span className="d4-tech-badge">React</span>
              <span className="d4-tech-badge">Node</span>
              <span className="d4-tech-badge">Stripe</span>
            </div>
          </div>
          <div className="d4-project-row">
            <span className="d4-project-num">03</span>
            <div className="d4-project-info">
              <h3>Language Learning App</h3>
              <p>Expo app w/ spaced repetition, speech recognition, gamification. 50K+ downloads.</p>
            </div>
            <div className="d4-project-tech">
              <span className="d4-tech-badge">Expo</span>
              <span className="d4-tech-badge">Gamify</span>
            </div>
          </div>
        </div>
      </section>

      {/* TRAINING */}
      <section className="d4-section" id="training">
        <div className="d4-section-header">
          <span className="d4-section-num">04</span>
          <h2 className="d4-section-title">Training</h2>
        </div>
        <div className="d4-training-grid">
          <div className="d4-training-cell">
            <span className="d4-training-badge">Mentorship</span>
            <h3>Zero to RN Dev</h3>
            <p>
              Personalized mentorship from JS fundamentals to publishing
              your first app.
            </p>
            <span className="d4-training-meta">12 weeks / Remote</span>
          </div>
          <div className="d4-training-cell">
            <span className="d4-training-badge">Workshop</span>
            <h3>AI for Frontend</h3>
            <p>
              Hands-on LLM integration, AI-powered UIs, intelligent
              feature shipping.
            </p>
            <span className="d4-training-meta">2 days / Remote + On-site</span>
          </div>
          <div className="d4-training-cell">
            <span className="d4-training-badge">Bootcamp</span>
            <h3>React + TS Intensive</h3>
            <p>
              Modern React patterns, TypeScript best practices, testing,
              production architecture.
            </p>
            <span className="d4-training-meta">1 week / On-site</span>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="d4-section d4-testimonials-wrap">
        <div className="d4-testimonials-grid">
          <div className="d4-testimonial-cell">
            <p className="quote">
              "Zafer delivered our MVP in 6 weeks. His React Native expertise
              and understanding of startup speed were exactly what we needed."
            </p>
            <p className="author">Mehmet K.</p>
            <p className="role">CEO, HealthTech Startup</p>
          </div>
          <div className="d4-testimonial-cell">
            <p className="quote">
              "The mentorship was transformative. Zero mobile experience to
              shipping my own app in 3 months."
            </p>
            <p className="author">Elif D.</p>
            <p className="role">Junior Developer</p>
          </div>
          <div className="d4-testimonial-cell">
            <p className="quote">
              "His AI integration work added a real competitive edge. Clean code,
              clear communication, always on deadline."
            </p>
            <p className="author">Ahmet Y.</p>
            <p className="role">CTO, Fintech Company</p>
          </div>
        </div>
      </section>

      {/* BLOG */}
      <section className="d4-section" id="blog">
        <div className="d4-section-header">
          <span className="d4-section-num">05</span>
          <h2 className="d4-section-title">Blog</h2>
        </div>
        <div className="d4-blog-list">
          <a className="d4-blog-row" href="#">
            <span className="d4-blog-date">2025.01</span>
            <span className="d4-blog-title">AI Features with React Native + On-Device Models</span>
          </a>
          <a className="d4-blog-row" href="#">
            <span className="d4-blog-date">2024.12</span>
            <span className="d4-blog-title">Expo Router v4: File-Based Routing Done Right</span>
          </a>
          <a className="d4-blog-row" href="#">
            <span className="d4-blog-date">2024.11</span>
            <span className="d4-blog-title">From Freelance to Product: 5 Apps Shipped</span>
          </a>
          <a className="d4-blog-row" href="#">
            <span className="d4-blog-date">2024.10</span>
            <span className="d4-blog-title">TypeScript Patterns for React Developers</span>
          </a>
        </div>
      </section>

      {/* NEWSLETTER */}
      <div className="d4-newsletter">
        <h3>Subscribe to the newsletter</h3>
        <form className="d4-newsletter-form" onSubmit={e => e.preventDefault()}>
          <input type="email" placeholder="your@email.dev" />
          <button type="submit">Join</button>
        </form>
      </div>

      {/* CONTACT */}
      <section className="d4-section" id="contact">
        <div className="d4-section-header">
          <span className="d4-section-num">06</span>
          <h2 className="d4-section-title">Contact</h2>
        </div>
        <div className="d4-contact-grid">
          <div className="d4-contact-left">
            <h2>Let's build something brutal.</h2>
            <p>
              Startup founder? Team lead? Developer? Whether you need an app
              built, AI integrated, or your team trained — let's talk.
            </p>
            <div className="d4-contact-links">
              <a className="d4-contact-link" href="#">GitHub &rarr;</a>
              <a className="d4-contact-link" href="#">LinkedIn &rarr;</a>
              <a className="d4-contact-link" href="#">Twitter &rarr;</a>
              <a className="d4-contact-link" href="mailto:hello@zaferayan.dev">hello@zaferayan.dev &rarr;</a>
            </div>
          </div>
          <div className="d4-contact-right">
            <form className="d4-form" onSubmit={e => e.preventDefault()}>
              <input className="d4-input" type="text" placeholder="Name" />
              <input className="d4-input" type="email" placeholder="Email" />
              <textarea className="d4-input d4-textarea" placeholder="Message" />
              <button className="d4-btn-submit" type="submit">Send It</button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="d4-footer">
        <p>&copy; {new Date().getFullYear()} Zafer Ayan</p>
        <p>React + TypeScript</p>
      </footer>
    </div>
  )
}
