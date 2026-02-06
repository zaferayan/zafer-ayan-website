import './Design5.css'

export default function Design5() {
  return (
    <div className="d5">
      {/* NAV */}
      <nav className="d5-nav">
        <div className="d5-nav-brand">zafer<span>.</span></div>
        <div className="d5-nav-links">
          <a className="d5-nav-link" href="#services">Services</a>
          <a className="d5-nav-link" href="#projects">Projects</a>
          <a className="d5-nav-link" href="#training">Training</a>
          <a className="d5-nav-link" href="#blog">Blog</a>
          <a className="d5-nav-cta" href="#contact">Let's Talk</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="d5-hero">
        <div className="d5-blob-1" />
        <div className="d5-blob-2" />
        <div className="d5-hero-badge">Available for Projects</div>
        <h1>
          Building apps that<br />
          people <span className="warm">love</span> to use.
        </h1>
        <p className="d5-hero-body">
          I'm Zafer, a frontend developer and React Native specialist.
          I help startups ship faster with React, TypeScript, Expo,
          and AI-powered features — from idea to App Store.
        </p>
        <div className="d5-hero-actions">
          <button className="d5-btn-warm">Book a Call</button>
          <button className="d5-btn-soft">View My Work</button>
        </div>
      </section>

      {/* TRUST */}
      <div className="d5-trust">
        <div className="d5-trust-item">
          <div className="d5-trust-num">7+</div>
          <div className="d5-trust-label">Years experience</div>
        </div>
        <div className="d5-trust-item">
          <div className="d5-trust-num">30+</div>
          <div className="d5-trust-label">Projects shipped</div>
        </div>
        <div className="d5-trust-item">
          <div className="d5-trust-num">15+</div>
          <div className="d5-trust-label">Developers mentored</div>
        </div>
        <div className="d5-trust-item">
          <div className="d5-trust-num">5</div>
          <div className="d5-trust-label">Apps in production</div>
        </div>
      </div>

      {/* STORY */}
      <div className="d5-content">
        <div className="d5-story">
          <h2>My story, in short.</h2>
          <p>
            I started as a curious developer tinkering with JavaScript and fell
            in love with building things people actually use. Over 7+ years,
            I've gone from writing my first React component to shipping
            production apps used by tens of thousands of people.
          </p>
          <p>
            Today, I work at the intersection of frontend development, mobile
            apps, and AI. I partner with startups to build their products,
            consult with teams on architecture, and mentor developers who
            want to go from zero to shipping real apps.
          </p>
        </div>
      </div>

      {/* SERVICES */}
      <div className="d5-content d5-section" id="services">
        <div className="d5-section-header">
          <div className="d5-section-badge">What I Do</div>
          <h2 className="d5-section-title">Services that deliver results</h2>
        </div>
        <div className="d5-services-grid">
          <div className="d5-service-card">
            <div className="d5-service-icon mobile">&#128241;</div>
            <h3>React Native &amp; Expo Apps</h3>
            <p>
              Beautiful, performant cross-platform mobile apps. From your first
              MVP to App Store success — with payments, push notifications,
              and OTA updates built in.
            </p>
          </div>
          <div className="d5-service-card">
            <div className="d5-service-icon web">&#127760;</div>
            <h3>React Web Applications</h3>
            <p>
              Fast, modern web apps with React and TypeScript. Server rendering,
              complex state management, and interfaces your users will love.
            </p>
          </div>
          <div className="d5-service-card">
            <div className="d5-service-icon ai">&#10024;</div>
            <h3>AI-Powered Features</h3>
            <p>
              Making AI feel natural. I integrate language models, computer vision,
              and smart automation into your apps through thoughtful, human-centered UX.
            </p>
          </div>
          <div className="d5-service-card">
            <div className="d5-service-icon consult">&#128161;</div>
            <h3>Technical Consulting</h3>
            <p>
              Architecture reviews, tech stack guidance, and code audits.
              Helping your team build on foundations that scale.
            </p>
          </div>
        </div>
      </div>

      {/* PROJECTS */}
      <div className="d5-content d5-section" id="projects">
        <div className="d5-section-header">
          <div className="d5-section-badge">Portfolio</div>
          <h2 className="d5-section-title">Things I've built</h2>
        </div>
        <div className="d5-projects-grid">
          <div className="d5-project-card">
            <span className="d5-project-tag">Mobile + AI</span>
            <h3>AI Fitness Companion</h3>
            <p>
              React Native app with AI workout planning and real-time form
              correction using device camera. Personalized nutrition tracking.
            </p>
            <div className="d5-project-stack">
              <span className="d5-stack-chip">Expo</span>
              <span className="d5-stack-chip">AI</span>
              <span className="d5-stack-chip">Vision</span>
            </div>
          </div>
          <div className="d5-project-card">
            <span className="d5-project-tag">Web + Commerce</span>
            <h3>Marketplace Platform</h3>
            <p>
              Full-stack marketplace with real-time inventory, Stripe payments,
              and a custom CMS. Scaled to 10K+ daily active users.
            </p>
            <div className="d5-project-stack">
              <span className="d5-stack-chip">React</span>
              <span className="d5-stack-chip">Node.js</span>
              <span className="d5-stack-chip">Stripe</span>
            </div>
          </div>
          <div className="d5-project-card">
            <span className="d5-project-tag">Mobile + EdTech</span>
            <h3>Language Learning App</h3>
            <p>
              Expo app with spaced repetition, speech recognition, and gamified
              progress. 50K+ downloads across both stores.
            </p>
            <div className="d5-project-stack">
              <span className="d5-stack-chip">Expo</span>
              <span className="d5-stack-chip">Gamification</span>
            </div>
          </div>
        </div>
      </div>

      {/* TRAINING */}
      <div className="d5-content d5-section" id="training">
        <div className="d5-section-header">
          <div className="d5-section-badge">Education</div>
          <h2 className="d5-section-title">Learn with me</h2>
        </div>
        <div className="d5-training-grid">
          <div className="d5-training-card highlight">
            <span className="d5-training-type">1:1 Mentorship</span>
            <h3>Zero to React Native Developer</h3>
            <p>
              Personalized mentorship from JavaScript fundamentals to publishing
              your first app on the App Store.
            </p>
            <span className="d5-training-meta">12 weeks &middot; Remote</span>
            <button className="d5-btn-start">Start Mentorship</button>
          </div>
          <div className="d5-training-card">
            <span className="d5-training-type">Workshop</span>
            <h3>AI for Frontend Developers</h3>
            <p>
              Hands-on workshop on integrating LLMs, building AI UIs, and
              shipping intelligent features.
            </p>
            <span className="d5-training-meta">2 days &middot; Remote / On-site</span>
          </div>
          <div className="d5-training-card">
            <span className="d5-training-type">Team Bootcamp</span>
            <h3>React &amp; TypeScript Intensive</h3>
            <p>
              Modern React patterns, TypeScript best practices, testing, and
              production-ready architecture for your team.
            </p>
            <span className="d5-training-meta">1 week &middot; On-site</span>
          </div>
        </div>
      </div>

      {/* TESTIMONIALS */}
      <div className="d5-content d5-section">
        <div className="d5-section-header">
          <div className="d5-section-badge">Kind Words</div>
          <h2 className="d5-section-title">What people are saying</h2>
        </div>
        <div className="d5-testimonials-grid">
          <div className="d5-testimonial-card">
            <blockquote>
              "Zafer delivered our MVP in 6 weeks. His React Native expertise
              and startup understanding were exactly what we needed."
            </blockquote>
            <p className="d5-testimonial-author">Mehmet K.</p>
            <p className="d5-testimonial-role">CEO, HealthTech Startup</p>
          </div>
          <div className="d5-testimonial-card">
            <blockquote>
              "The mentorship program changed my career. I went from zero mobile
              experience to shipping my own app in 3 months."
            </blockquote>
            <p className="d5-testimonial-author">Elif D.</p>
            <p className="d5-testimonial-role">Junior Developer</p>
          </div>
          <div className="d5-testimonial-card">
            <blockquote>
              "His AI integration work added a genuine competitive edge to our product.
              Clean code, clear communication, always on time."
            </blockquote>
            <p className="d5-testimonial-author">Ahmet Y.</p>
            <p className="d5-testimonial-role">CTO, Fintech Company</p>
          </div>
        </div>
      </div>

      {/* BLOG */}
      <div className="d5-content d5-section" id="blog">
        <div className="d5-section-header">
          <div className="d5-section-badge">Blog</div>
          <h2 className="d5-section-title">Latest thoughts</h2>
        </div>
        <div className="d5-blog-grid">
          <a className="d5-blog-card" href="#">
            <span className="d5-blog-date">January 2025</span>
            <h3>Building AI Features with React Native and On-Device Models</h3>
            <p>Leveraging on-device ML for intelligent features without cloud round-trips.</p>
          </a>
          <a className="d5-blog-card" href="#">
            <span className="d5-blog-date">December 2024</span>
            <h3>Expo Router v4: File-Based Routing Done Right</h3>
            <p>The routing paradigm that's changing how we build React Native apps.</p>
          </a>
          <a className="d5-blog-card" href="#">
            <span className="d5-blog-date">November 2024</span>
            <h3>From Freelance to Product: Shipping 5 Apps</h3>
            <p>Lessons from building and maintaining five production mobile apps.</p>
          </a>
          <a className="d5-blog-card" href="#">
            <span className="d5-blog-date">October 2024</span>
            <h3>TypeScript Patterns for React Developers</h3>
            <p>Advanced type-safe patterns that scale with your codebase.</p>
          </a>
        </div>
      </div>

      {/* CONTACT + NEWSLETTER */}
      <div className="d5-content d5-cta-section" id="contact">
        <div className="d5-cta-grid">
          <div className="d5-cta-card">
            <h2>Let's work together</h2>
            <p>
              Have a project in mind, need mentorship, or just want to chat
              about React Native and AI? I'd love to hear from you.
            </p>
            <form className="d5-form" onSubmit={e => e.preventDefault()}>
              <input className="d5-input" type="text" placeholder="Your name" />
              <input className="d5-input" type="email" placeholder="Your email" />
              <textarea className="d5-input d5-textarea" placeholder="Tell me about your project..." />
              <button className="d5-btn-send" type="submit">Send Message</button>
            </form>
          </div>
          <div className="d5-newsletter-card">
            <h2>Stay in the loop</h2>
            <p>
              Weekly insights on React Native, AI, and building products
              people love. Join 500+ developers.
            </p>
            <form className="d5-newsletter-form" onSubmit={e => e.preventDefault()}>
              <input
                className="d5-newsletter-input"
                type="email"
                placeholder="your@email.com"
              />
              <button className="d5-btn-subscribe" type="submit">Join</button>
            </form>
            <div className="d5-social-row">
              <a className="d5-social-chip" href="#">GitHub</a>
              <a className="d5-social-chip" href="#">LinkedIn</a>
              <a className="d5-social-chip" href="#">Twitter</a>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="d5-footer">
        <p>&copy; {new Date().getFullYear()} Zafer Ayan. Built with React &amp; TypeScript.</p>
      </footer>
    </div>
  )
}
