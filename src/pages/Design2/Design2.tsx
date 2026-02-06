import './Design2.css'

export default function Design2() {
  return (
    <div className="d2">
      {/* NAV */}
      <nav className="d2-nav">
        <div className="d2-nav-brand">Zafer <em>Ayan</em></div>
        <div className="d2-nav-links">
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#training">Training</a>
          <a href="#journal">Journal</a>
          <a href="#contact" className="d2-nav-cta">Get in Touch</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="d2-hero">
        <div className="d2-hero-left">
          <span className="d2-hero-label">Frontend Developer & React Native Specialist</span>
          <h1 className="d2-hero-title">
            Crafting <em>Digital</em><br />
            Products That<br />
            Ship &amp; Scale
          </h1>
          <p className="d2-hero-body">
            I bridge the gap between AI and frontend development, helping
            startups and teams build production-ready mobile and web applications
            with React, TypeScript, and Expo.
          </p>
        </div>
        <div className="d2-hero-right">
          <div className="d2-hero-stat">
            <span className="d2-stat-num">7+</span>
            <span className="d2-stat-text">Years of<br />Experience</span>
          </div>
          <div className="d2-hero-stat">
            <span className="d2-stat-num">30+</span>
            <span className="d2-stat-text">Projects<br />Delivered</span>
          </div>
          <div className="d2-hero-stat">
            <span className="d2-stat-num">15+</span>
            <span className="d2-stat-text">Developers<br />Mentored</span>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="d2-marquee">
        <div className="d2-marquee-track">
          {[1, 2].map(i => (
            <span key={i} style={{ display: 'contents' }}>
              <span className="d2-marquee-item">React<span>&bull;</span></span>
              <span className="d2-marquee-item">React Native<span>&bull;</span></span>
              <span className="d2-marquee-item">Expo<span>&bull;</span></span>
              <span className="d2-marquee-item">TypeScript<span>&bull;</span></span>
              <span className="d2-marquee-item">AI Integration<span>&bull;</span></span>
              <span className="d2-marquee-item">Mobile Apps<span>&bull;</span></span>
              <span className="d2-marquee-item">Mentorship<span>&bull;</span></span>
              <span className="d2-marquee-item">Product Development<span>&bull;</span></span>
            </span>
          ))}
        </div>
      </div>

      {/* SERVICES */}
      <div className="d2-editorial" id="services">
        <aside className="d2-editorial-aside">
          <span className="d2-editorial-label">Services & Expertise</span>
        </aside>
        <div className="d2-editorial-content">
          <h2 className="d2-editorial-title">What I bring to the table.</h2>
          <div className="d2-services-grid">
            <div className="d2-service-item">
              <span className="d2-service-num">01</span>
              <h3 className="d2-service-name">Mobile App Development</h3>
              <p className="d2-service-desc">
                Cross-platform apps with React Native &amp; Expo. From MVP to App Store —
                payments, notifications, OTA updates, and seamless user experiences.
              </p>
            </div>
            <div className="d2-service-item">
              <span className="d2-service-num">02</span>
              <h3 className="d2-service-name">Web Applications</h3>
              <p className="d2-service-desc">
                High-performance React applications with TypeScript. Server rendering,
                complex state management, and pixel-perfect implementations.
              </p>
            </div>
            <div className="d2-service-item">
              <span className="d2-service-num">03</span>
              <h3 className="d2-service-name">AI-Powered Features</h3>
              <p className="d2-service-desc">
                Integrating language models, computer vision, and intelligent
                automation into production applications through intuitive interfaces.
              </p>
            </div>
            <div className="d2-service-item">
              <span className="d2-service-num">04</span>
              <h3 className="d2-service-name">Technical Consulting</h3>
              <p className="d2-service-desc">
                Architecture reviews, tech stack decisions, and scalability planning.
                Helping engineering teams build on solid foundations.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* PULLQUOTE */}
      <section className="d2-pullquote">
        <blockquote>
          "Great software is built at the intersection of technical excellence
          and deep empathy for the people who use it."
        </blockquote>
        <cite>Zafer Ayan</cite>
      </section>

      {/* PROJECTS */}
      <div className="d2-editorial" id="work">
        <aside className="d2-editorial-aside">
          <span className="d2-editorial-label">Selected Work</span>
        </aside>
        <div className="d2-editorial-content">
          <h2 className="d2-editorial-title">Case studies from the field.</h2>
          <div className="d2-projects-grid">
            <div className="d2-project-card">
              <span className="d2-project-category">Mobile &bull; AI</span>
              <h3 className="d2-project-name">AI Fitness Companion</h3>
              <p className="d2-project-desc">
                React Native app with AI-powered workout planning and real-time
                form correction using on-device computer vision.
              </p>
              <a className="d2-project-link" href="#">Read Case Study &rarr;</a>
            </div>
            <div className="d2-project-card">
              <span className="d2-project-category">Web &bull; E-Commerce</span>
              <h3 className="d2-project-name">Marketplace Platform</h3>
              <p className="d2-project-desc">
                Full-stack marketplace with real-time inventory, Stripe integration,
                and a custom CMS serving 10K+ daily active users.
              </p>
              <a className="d2-project-link" href="#">Read Case Study &rarr;</a>
            </div>
            <div className="d2-project-card">
              <span className="d2-project-category">Mobile &bull; EdTech</span>
              <h3 className="d2-project-name">Language Learning App</h3>
              <p className="d2-project-desc">
                Expo app featuring spaced repetition and speech recognition.
                50K+ downloads across App Store and Google Play.
              </p>
              <a className="d2-project-link" href="#">Read Case Study &rarr;</a>
            </div>
          </div>
        </div>
      </div>

      {/* TRAINING */}
      <div className="d2-editorial" id="training">
        <aside className="d2-editorial-aside">
          <span className="d2-editorial-label">Education</span>
        </aside>
        <div className="d2-editorial-content">
          <h2 className="d2-editorial-title">Training &amp; mentorship programs.</h2>
          <div className="d2-training-list">
            <div className="d2-training-item">
              <span className="d2-training-type">1:1 Mentorship</span>
              <span className="d2-training-name">Zero to React Native Developer</span>
              <span className="d2-training-duration">12 weeks &bull; Remote</span>
            </div>
            <div className="d2-training-item">
              <span className="d2-training-type">Workshop</span>
              <span className="d2-training-name">AI for Frontend Developers</span>
              <span className="d2-training-duration">2 days &bull; Remote / On-site</span>
            </div>
            <div className="d2-training-item">
              <span className="d2-training-type">Team Training</span>
              <span className="d2-training-name">React &amp; TypeScript Bootcamp</span>
              <span className="d2-training-duration">1 week &bull; On-site</span>
            </div>
            <div className="d2-training-item">
              <span className="d2-training-type">Course</span>
              <span className="d2-training-name">Building Production Expo Apps</span>
              <span className="d2-training-duration">Self-paced &bull; Online</span>
            </div>
          </div>
        </div>
      </div>

      {/* TESTIMONIALS */}
      <section className="d2-testimonials-section">
        <h2 className="d2-testimonials-title">What clients &amp; students say.</h2>
        <div className="d2-testimonials-grid">
          <div className="d2-testimonial-item">
            <p className="d2-testimonial-text">
              "Zafer delivered our MVP in 6 weeks flat. His React Native expertise
              and understanding of startup velocity were exactly what we needed
              to get to market."
            </p>
            <p className="d2-testimonial-name">Mehmet K.</p>
            <p className="d2-testimonial-title">CEO, HealthTech Startup</p>
          </div>
          <div className="d2-testimonial-item">
            <p className="d2-testimonial-text">
              "The mentorship program was transformative. I went from zero mobile
              experience to publishing my first app in three months. Zafer's
              teaching style is practical and results-driven."
            </p>
            <p className="d2-testimonial-name">Elif D.</p>
            <p className="d2-testimonial-title">Junior Developer</p>
          </div>
          <div className="d2-testimonial-item">
            <p className="d2-testimonial-text">
              "His AI integration work gave our product a genuine competitive
              edge. Clean code, clear communication, and always ahead of deadlines."
            </p>
            <p className="d2-testimonial-name">Ahmet Y.</p>
            <p className="d2-testimonial-title">CTO, Fintech Company</p>
          </div>
        </div>
      </section>

      {/* BLOG */}
      <div className="d2-editorial" id="journal">
        <aside className="d2-editorial-aside">
          <span className="d2-editorial-label">Journal</span>
        </aside>
        <div className="d2-editorial-content">
          <h2 className="d2-editorial-title">Latest thinking.</h2>
          <div className="d2-blog-grid">
            <a className="d2-blog-item" href="#">
              <p className="d2-blog-date">January 2025</p>
              <h3 className="d2-blog-title">Building AI Features with React Native and On-Device Models</h3>
              <p className="d2-blog-excerpt">How to leverage on-device ML to add intelligent features without round-tripping to the cloud.</p>
            </a>
            <a className="d2-blog-item" href="#">
              <p className="d2-blog-date">December 2024</p>
              <h3 className="d2-blog-title">Expo Router v4: File-Based Routing Done Right</h3>
              <p className="d2-blog-excerpt">A deep dive into the routing paradigm that's changing how we build React Native apps.</p>
            </a>
            <a className="d2-blog-item" href="#">
              <p className="d2-blog-date">November 2024</p>
              <h3 className="d2-blog-title">From Freelance to Product: Shipping 5 Apps Solo</h3>
              <p className="d2-blog-excerpt">Lessons learned from building, launching, and maintaining five production mobile apps.</p>
            </a>
            <a className="d2-blog-item" href="#">
              <p className="d2-blog-date">October 2024</p>
              <h3 className="d2-blog-title">TypeScript Patterns Every React Dev Should Know</h3>
              <p className="d2-blog-excerpt">Advanced patterns for type-safe React applications that scale with your codebase.</p>
            </a>
          </div>
        </div>
      </div>

      {/* NEWSLETTER */}
      <section className="d2-newsletter">
        <h3>Stay in the loop.</h3>
        <form className="d2-newsletter-form" onSubmit={e => e.preventDefault()}>
          <input type="email" placeholder="Your email address" />
          <button className="d2-newsletter-btn" type="submit">Subscribe</button>
        </form>
      </section>

      {/* CONTACT */}
      <section className="d2-contact" id="contact">
        <div className="d2-contact-left">
          <h2 className="d2-contact-title">
            Let's create<br />
            something <em>remarkable</em>.
          </h2>
          <p className="d2-contact-body">
            Whether you're a startup founder looking for a technical partner,
            a team lead exploring new technologies, or a developer seeking
            mentorship — I'd love to hear from you.
          </p>
          <div className="d2-contact-socials">
            <a className="d2-contact-social" href="#">GitHub</a>
            <a className="d2-contact-social" href="#">LinkedIn</a>
            <a className="d2-contact-social" href="#">Twitter</a>
          </div>
        </div>
        <div className="d2-contact-right">
          <form className="d2-form" onSubmit={e => e.preventDefault()}>
            <div className="d2-field">
              <label>Your Name</label>
              <input type="text" placeholder="Jane Doe" />
            </div>
            <div className="d2-field">
              <label>Email Address</label>
              <input type="email" placeholder="jane@company.com" />
            </div>
            <div className="d2-field">
              <label>Message</label>
              <textarea placeholder="Tell me about your project..." />
            </div>
            <button className="d2-submit" type="submit">Send Message</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="d2-footer">
        <p>&copy; {new Date().getFullYear()} Zafer Ayan. All rights reserved.</p>
        <p>Built with React &amp; TypeScript</p>
      </footer>
    </div>
  )
}
