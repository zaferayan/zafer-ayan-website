import './Design3.css'

export default function Design3() {
  return (
    <div className="d3">
      {/* NAV */}
      <nav className="d3-nav">
        <div className="d3-nav-brand">zafer<span>ayan</span></div>
        <div className="d3-nav-links">
          <a className="d3-nav-link" href="#services">Services</a>
          <a className="d3-nav-link" href="#projects">Projects</a>
          <a className="d3-nav-link" href="#training">Training</a>
          <a className="d3-nav-link" href="#blog">Blog</a>
          <a className="d3-nav-cta" href="#contact">Book a Call</a>
        </div>
      </nav>

      {/* HERO BENTO */}
      <div className="d3-hero-bento">
        <div className="d3-bento-card d3-bento-main">
          <span className="d3-bento-label">Frontend Developer & React Native Specialist</span>
          <h1>I design, build &amp; ship digital products.</h1>
          <p>
            Helping startups and teams create production-ready mobile and web
            applications with React, TypeScript, Expo, and AI-powered features.
          </p>
          <div className="d3-bento-actions">
            <button className="d3-btn-light">Book a Call</button>
            <button className="d3-btn-outline">View Work</button>
          </div>
        </div>

        <div className="d3-bento-card d3-bento-stats">
          <div className="d3-stat-row">
            <span className="d3-stat-number">7+</span>
            <span className="d3-stat-label">Years Experience</span>
          </div>
          <div className="d3-stat-row">
            <span className="d3-stat-number">30+</span>
            <span className="d3-stat-label">Projects Shipped</span>
          </div>
          <div className="d3-stat-row">
            <span className="d3-stat-number">15+</span>
            <span className="d3-stat-label">Devs Mentored</span>
          </div>
        </div>

        <div className="d3-bento-card d3-bento-skills">
          <h3>Core Stack</h3>
          <div className="d3-skills-list">
            {['React', 'React Native', 'Expo', 'TypeScript', 'Next.js', 'Node.js', 'AI/ML', 'Firebase'].map(s => (
              <span key={s} className="d3-skill-pill">{s}</span>
            ))}
          </div>
        </div>
      </div>

      {/* SERVICES */}
      <div className="d3-content d3-services-section" id="services">
        <p className="d3-section-label">Services</p>
        <h2 className="d3-section-title">How I can help</h2>
        <div className="d3-services-bento">
          <div className="d3-service-card">
            <div className="d3-service-emoji">&#128241;</div>
            <h3>React Native &amp; Expo Apps</h3>
            <p>
              Cross-platform mobile applications from concept to App Store.
              Payments, push notifications, OTA updates, and native performance.
            </p>
          </div>
          <div className="d3-service-card">
            <div className="d3-service-emoji">&#127760;</div>
            <h3>React Web Applications</h3>
            <p>
              High-performance SPAs and web apps with React and TypeScript.
              Server rendering, state management, and pixel-perfect UI.
            </p>
          </div>
          <div className="d3-service-card">
            <div className="d3-service-emoji">&#129302;</div>
            <h3>AI-Powered Features</h3>
            <p>
              Integrating language models, computer vision, and automation
              into production apps through intuitive, user-friendly interfaces.
            </p>
          </div>
          <div className="d3-service-card">
            <div className="d3-service-emoji">&#128640;</div>
            <h3>Technical Consulting</h3>
            <p>
              Architecture reviews, tech stack decisions, and scalability planning.
              Helping teams build on the right foundations from day one.
            </p>
          </div>
        </div>
      </div>

      {/* PROJECTS */}
      <div className="d3-content d3-projects-section" id="projects">
        <p className="d3-section-label">Portfolio</p>
        <h2 className="d3-section-title">Selected work</h2>
        <div className="d3-projects-bento">
          <div className="d3-project-card">
            <span className="d3-project-badge">Mobile + AI</span>
            <h3>AI Fitness Companion</h3>
            <p>
              React Native app with AI-powered workout planning and real-time
              form correction using device camera. Personalized nutrition tracking.
            </p>
            <div className="d3-project-tags">
              <span className="d3-project-tag">Expo</span>
              <span className="d3-project-tag">AI</span>
              <span className="d3-project-tag">Vision</span>
            </div>
          </div>
          <div className="d3-project-card">
            <span className="d3-project-badge">Web + E-Commerce</span>
            <h3>Marketplace Platform</h3>
            <p>
              Full-stack marketplace with real-time inventory, Stripe payments,
              and custom CMS. Scaled to 10K+ daily active users.
            </p>
            <div className="d3-project-tags">
              <span className="d3-project-tag">React</span>
              <span className="d3-project-tag">Node.js</span>
              <span className="d3-project-tag">Stripe</span>
            </div>
          </div>
          <div className="d3-project-card">
            <span className="d3-project-badge">Mobile + EdTech</span>
            <h3>Language Learning App</h3>
            <p>
              Expo app with spaced repetition, speech recognition, and gamified
              progress. 50K+ downloads on App Store and Google Play.
            </p>
            <div className="d3-project-tags">
              <span className="d3-project-tag">Expo</span>
              <span className="d3-project-tag">Gamification</span>
            </div>
          </div>
        </div>
      </div>

      {/* TRAINING */}
      <div className="d3-content d3-training-section" id="training">
        <p className="d3-section-label">Education</p>
        <h2 className="d3-section-title">Training &amp; mentorship</h2>
        <div className="d3-training-bento">
          <div className="d3-training-card featured">
            <span className="d3-training-type">1:1 Mentorship</span>
            <h3>Zero to React Native Developer</h3>
            <p>
              Personalized program for developers breaking into mobile.
              From JavaScript fundamentals to publishing your first app.
            </p>
            <span className="d3-training-meta">12 weeks &middot; Remote</span>
            <button className="d3-btn-training">Start Mentorship</button>
          </div>
          <div className="d3-training-card">
            <span className="d3-training-type">Workshop</span>
            <h3>AI for Frontend Developers</h3>
            <p>
              Hands-on workshop integrating LLMs, building AI-powered UIs,
              and shipping intelligent features. For teams and individuals.
            </p>
            <span className="d3-training-meta">2 days &middot; Remote / On-site</span>
          </div>
          <div className="d3-training-card">
            <span className="d3-training-type">Team Training</span>
            <h3>React &amp; TypeScript Bootcamp</h3>
            <p>
              Intensive training on modern React patterns, TypeScript best
              practices, testing, and production architecture.
            </p>
            <span className="d3-training-meta">1 week &middot; On-site</span>
          </div>
        </div>
      </div>

      {/* TESTIMONIALS */}
      <div className="d3-content d3-testimonials-section">
        <p className="d3-section-label">Testimonials</p>
        <h2 className="d3-section-title">What people say</h2>
        <div className="d3-testimonials-bento">
          <div className="d3-testimonial-card">
            <div className="d3-testimonial-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <blockquote>
              "Zafer delivered our MVP in 6 weeks. His React Native expertise
              and startup mindset were exactly what we needed to get to market."
            </blockquote>
            <p className="d3-testimonial-author">Mehmet K.</p>
            <p className="d3-testimonial-role">CEO, HealthTech Startup</p>
          </div>
          <div className="d3-testimonial-card">
            <div className="d3-testimonial-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <blockquote>
              "The mentorship program transformed my career. I shipped my
              first app in 3 months with zero prior mobile experience."
            </blockquote>
            <p className="d3-testimonial-author">Elif D.</p>
            <p className="d3-testimonial-role">Junior Developer</p>
          </div>
          <div className="d3-testimonial-card">
            <div className="d3-testimonial-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <blockquote>
              "His AI integration work added a competitive edge to our product.
              Clean code, clear communication, always on deadline."
            </blockquote>
            <p className="d3-testimonial-author">Ahmet Y.</p>
            <p className="d3-testimonial-role">CTO, Fintech Company</p>
          </div>
        </div>
      </div>

      {/* BLOG */}
      <div className="d3-content d3-blog-section" id="blog">
        <p className="d3-section-label">Blog</p>
        <h2 className="d3-section-title">Latest posts</h2>
        <div className="d3-blog-bento">
          <a className="d3-blog-card" href="#">
            <span className="d3-blog-date">January 2025</span>
            <h3>Building AI Features with React Native and On-Device Models</h3>
            <p>Leveraging on-device ML for intelligent features without cloud round-trips.</p>
          </a>
          <a className="d3-blog-card" href="#">
            <span className="d3-blog-date">December 2024</span>
            <h3>Expo Router v4: File-Based Routing Done Right</h3>
            <p>Deep dive into the routing paradigm changing React Native development.</p>
          </a>
          <a className="d3-blog-card" href="#">
            <span className="d3-blog-date">November 2024</span>
            <h3>From Freelance to Product: Shipping 5 Apps</h3>
            <p>Lessons from building, launching, and maintaining production mobile apps.</p>
          </a>
          <a className="d3-blog-card" href="#">
            <span className="d3-blog-date">October 2024</span>
            <h3>TypeScript Patterns for React Developers</h3>
            <p>Advanced patterns for type-safe applications that scale.</p>
          </a>
        </div>
      </div>

      {/* CONTACT + NEWSLETTER */}
      <div className="d3-content d3-bottom-bento" id="contact">
        <div className="d3-contact-card">
          <h2>Let's work together</h2>
          <p>
            Have a project in mind, need mentorship, or just want to chat about
            React Native and AI? Drop me a message.
          </p>
          <form className="d3-form" onSubmit={e => e.preventDefault()}>
            <input className="d3-input" type="text" placeholder="Your name" />
            <input className="d3-input" type="email" placeholder="Your email" />
            <textarea className="d3-input d3-textarea" placeholder="Your message" />
            <button className="d3-btn-submit" type="submit">Send Message</button>
          </form>
        </div>
        <div className="d3-newsletter-card">
          <h2>Stay updated</h2>
          <p>
            Weekly insights on React Native, AI integration, and building
            products that ship. Join 500+ developers.
          </p>
          <form className="d3-newsletter-form" onSubmit={e => e.preventDefault()}>
            <input
              className="d3-newsletter-input"
              type="email"
              placeholder="your@email.com"
            />
            <button className="d3-btn-subscribe" type="submit">Subscribe</button>
          </form>
          <div className="d3-social-links">
            <a className="d3-social-link" href="#">GitHub</a>
            <a className="d3-social-link" href="#">LinkedIn</a>
            <a className="d3-social-link" href="#">Twitter</a>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="d3-footer">
        <p>&copy; {new Date().getFullYear()} Zafer Ayan. Built with React &amp; TypeScript.</p>
      </footer>
    </div>
  )
}
