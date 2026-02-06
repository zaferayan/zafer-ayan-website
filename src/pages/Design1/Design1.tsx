import { useState } from 'react'
import './Design1.css'

export default function Design1() {
  const [email, setEmail] = useState('')

  return (
    <div className="d1">
      {/* NAV */}
      <nav className="d1-nav">
        <div className="d1-nav-logo">
          ZAFER<span>.AYAN</span>
        </div>
        <div className="d1-nav-links">
          <a href="#services">services</a>
          <a href="#projects">projects</a>
          <a href="#training">training</a>
          <a href="#blog">blog</a>
          <a href="#contact">contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="d1-hero">
        <p className="d1-prompt">zafer@dev ~ %</p>
        <h1 className="d1-hero-title">
          I build apps that<br />
          ship &amp; scale.
          <span className="d1-cursor" />
        </h1>
        <p className="d1-hero-sub">
          Frontend Developer &amp; React Native specialist bridging{' '}
          <span className="highlight">AI</span> and modern mobile experiences.
          From concept to App Store — I help startups move faster with{' '}
          <span className="highlight">React</span>,{' '}
          <span className="highlight">TypeScript</span>, and{' '}
          <span className="highlight">Expo</span>.
        </p>
        <div className="d1-hero-actions">
          <button className="d1-btn-primary">Book a Call</button>
          <button className="d1-btn-secondary">View Projects</button>
        </div>
      </section>

      {/* STATUS */}
      <div className="d1-status">
        <div className="d1-status-item">
          <span className="d1-status-val">7+</span>
          <span className="d1-status-label">Years Shipping Code</span>
        </div>
        <div className="d1-status-item">
          <span className="d1-status-val">30+</span>
          <span className="d1-status-label">Projects Delivered</span>
        </div>
        <div className="d1-status-item">
          <span className="d1-status-val">15+</span>
          <span className="d1-status-label">Developers Mentored</span>
        </div>
        <div className="d1-status-item">
          <span className="d1-status-val">5</span>
          <span className="d1-status-label">Apps in Production</span>
        </div>
      </div>

      {/* SERVICES */}
      <section className="d1-section" id="services">
        <p className="d1-section-header">// services</p>
        <h2 className="d1-section-title">What I Do</h2>
        <div className="d1-services-grid">
          <div className="d1-service-card">
            <p className="d1-service-icon">[MOBILE]</p>
            <h3 className="d1-service-title">React Native &amp; Expo Apps</h3>
            <p className="d1-service-desc">
              Cross-platform mobile apps built with Expo. From MVP to production
              — payments, push notifications, OTA updates, and App Store deployment.
            </p>
          </div>
          <div className="d1-service-card">
            <p className="d1-service-icon">[WEB]</p>
            <h3 className="d1-service-title">React Web Applications</h3>
            <p className="d1-service-desc">
              High-performance SPAs and web apps with React, TypeScript, and
              modern tooling. Server-side rendering, state management, API integration.
            </p>
          </div>
          <div className="d1-service-card">
            <p className="d1-service-icon">[AI]</p>
            <h3 className="d1-service-title">AI-Powered Features</h3>
            <p className="d1-service-desc">
              Integrating LLMs, computer vision, and intelligent automation
              into frontend applications. Making AI accessible through great UX.
            </p>
          </div>
          <div className="d1-service-card">
            <p className="d1-service-icon">[CONSULT]</p>
            <h3 className="d1-service-title">Technical Consulting</h3>
            <p className="d1-service-desc">
              Architecture reviews, tech stack decisions, and code audits.
              Helping teams choose the right tools and build scalable foundations.
            </p>
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section className="d1-section">
        <p className="d1-section-header">// stack</p>
        <h2 className="d1-section-title">Technologies</h2>
        <div className="d1-stack-grid">
          {['React', 'React Native', 'Expo', 'TypeScript', 'Next.js'].map(t => (
            <span key={t} className="d1-stack-tag primary">{t}</span>
          ))}
          {['Node.js', 'GraphQL', 'REST APIs', 'Firebase', 'Supabase', 'PostgreSQL', 'Git', 'CI/CD', 'Figma', 'TailwindCSS', 'Zustand', 'Redux'].map(t => (
            <span key={t} className="d1-stack-tag">{t}</span>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="d1-section" id="projects">
        <p className="d1-section-header">// projects</p>
        <h2 className="d1-section-title">Case Studies</h2>
        <div className="d1-projects-list">
          <div className="d1-project-item">
            <span className="d1-project-num">01</span>
            <div className="d1-project-info">
              <h3>AI Fitness Companion</h3>
              <p>React Native app with AI-powered workout planning, real-time form correction using device camera, and personalized nutrition tracking.</p>
            </div>
            <div className="d1-project-tags">
              <span className="d1-project-tag">EXPO</span>
              <span className="d1-project-tag">AI</span>
              <span className="d1-project-tag">VISION</span>
            </div>
          </div>
          <div className="d1-project-item">
            <span className="d1-project-num">02</span>
            <div className="d1-project-info">
              <h3>E-Commerce Platform</h3>
              <p>Full-stack marketplace with real-time inventory, Stripe payments, and a custom CMS. Scaled to 10K+ daily active users.</p>
            </div>
            <div className="d1-project-tags">
              <span className="d1-project-tag">REACT</span>
              <span className="d1-project-tag">NODE</span>
              <span className="d1-project-tag">STRIPE</span>
            </div>
          </div>
          <div className="d1-project-item">
            <span className="d1-project-num">03</span>
            <div className="d1-project-info">
              <h3>Language Learning App</h3>
              <p>Expo app with spaced repetition, speech recognition, and gamified progress. 50K+ downloads on App Store and Google Play.</p>
            </div>
            <div className="d1-project-tags">
              <span className="d1-project-tag">EXPO</span>
              <span className="d1-project-tag">GAMIFY</span>
            </div>
          </div>
        </div>
      </section>

      {/* TRAINING */}
      <section className="d1-section" id="training">
        <p className="d1-section-header">// training</p>
        <h2 className="d1-section-title">Mentorship &amp; Training</h2>
        <div className="d1-training-grid">
          <div className="d1-training-card">
            <span className="d1-training-badge">1:1 Mentorship</span>
            <h3 className="d1-training-title">Zero to React Native Developer</h3>
            <p className="d1-training-desc">
              Personalized mentorship program for developers who want to break into
              mobile development. From JavaScript fundamentals to publishing your first app.
            </p>
            <div className="d1-training-meta">
              Duration: <span>12 weeks</span> | Format: <span>Remote</span>
            </div>
          </div>
          <div className="d1-training-card">
            <span className="d1-training-badge">Workshop</span>
            <h3 className="d1-training-title">AI for Frontend Developers</h3>
            <p className="d1-training-desc">
              Hands-on workshop on integrating LLMs, building AI-powered UIs, and
              shipping intelligent features. For teams and individuals.
            </p>
            <div className="d1-training-meta">
              Duration: <span>2 days</span> | Format: <span>Remote / On-site</span>
            </div>
          </div>
          <div className="d1-training-card">
            <span className="d1-training-badge">Team Training</span>
            <h3 className="d1-training-title">React &amp; TypeScript Bootcamp</h3>
            <p className="d1-training-desc">
              Intensive team training on modern React patterns, TypeScript best
              practices, testing strategies, and production-ready architecture.
            </p>
            <div className="d1-training-meta">
              Duration: <span>1 week</span> | Format: <span>On-site</span>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="d1-section">
        <p className="d1-section-header">// testimonials</p>
        <h2 className="d1-section-title">What People Say</h2>
        <div className="d1-testimonials-grid">
          <div className="d1-testimonial">
            <p className="d1-testimonial-text">
              "Zafer delivered our MVP in 6 weeks. His React Native expertise
              and understanding of startup speed were exactly what we needed."
            </p>
            <p className="d1-testimonial-author">Mehmet K.</p>
            <p className="d1-testimonial-role">CEO, HealthTech Startup</p>
          </div>
          <div className="d1-testimonial">
            <p className="d1-testimonial-text">
              "The mentorship program transformed my career. I went from zero
              mobile experience to shipping my own app in 3 months."
            </p>
            <p className="d1-testimonial-author">Elif D.</p>
            <p className="d1-testimonial-role">Junior Developer</p>
          </div>
          <div className="d1-testimonial">
            <p className="d1-testimonial-text">
              "His AI integration work added a competitive edge to our product.
              Clean code, clear communication, and always on deadline."
            </p>
            <p className="d1-testimonial-author">Ahmet Y.</p>
            <p className="d1-testimonial-role">CTO, Fintech Company</p>
          </div>
        </div>
      </section>

      {/* BLOG */}
      <section className="d1-section" id="blog">
        <p className="d1-section-header">// blog</p>
        <h2 className="d1-section-title">Latest Posts</h2>
        <div className="d1-blog-list">
          <a className="d1-blog-item" href="#">
            <span className="d1-blog-title">Building AI-Powered Features with React Native and On-Device Models</span>
            <span className="d1-blog-date">2025.01</span>
          </a>
          <a className="d1-blog-item" href="#">
            <span className="d1-blog-title">Expo Router v4: File-Based Routing That Actually Works</span>
            <span className="d1-blog-date">2024.12</span>
          </a>
          <a className="d1-blog-item" href="#">
            <span className="d1-blog-title">From Freelance to Product: Lessons from Shipping 5 Apps</span>
            <span className="d1-blog-date">2024.11</span>
          </a>
          <a className="d1-blog-item" href="#">
            <span className="d1-blog-title">TypeScript Patterns Every React Developer Should Know</span>
            <span className="d1-blog-date">2024.10</span>
          </a>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="d1-newsletter">
        <h3>// subscribe</h3>
        <p>Weekly insights on React Native, AI integration, and building products that ship.</p>
        <form className="d1-newsletter-form" onSubmit={e => e.preventDefault()}>
          <input
            type="email"
            placeholder="your@email.dev"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <button className="d1-btn-primary" type="submit">Subscribe</button>
        </form>
      </section>

      {/* CONTACT */}
      <section className="d1-section" id="contact">
        <p className="d1-section-header">// contact</p>
        <h2 className="d1-section-title">Get In Touch</h2>
        <div className="d1-contact-grid">
          <div className="d1-contact-info">
            <h3>Let's build something together.</h3>
            <p>
              Whether you need a mobile app built, want to integrate AI into your
              product, or are looking for developer mentorship — I'm here to help.
            </p>
            <div className="d1-contact-links">
              <a className="d1-contact-link" href="#">&gt; github.com/zaferayan</a>
              <a className="d1-contact-link" href="#">&gt; linkedin.com/in/zaferayan</a>
              <a className="d1-contact-link" href="#">&gt; twitter.com/zaferayan</a>
              <a className="d1-contact-link" href="mailto:hello@zaferayan.dev">&gt; hello@zaferayan.dev</a>
            </div>
          </div>
          <form className="d1-form" onSubmit={e => e.preventDefault()}>
            <input className="d1-input" type="text" placeholder="name_" />
            <input className="d1-input" type="email" placeholder="email_" />
            <textarea className="d1-input d1-textarea" placeholder="message_" />
            <button className="d1-btn-primary" type="submit">Send Message</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="d1-footer">
        <p>&copy; {new Date().getFullYear()} Zafer AYAN. All rights reserved. // Built with React &amp; TypeScript</p>
      </footer>
    </div>
  )
}
