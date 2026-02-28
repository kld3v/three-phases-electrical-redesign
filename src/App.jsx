import { useState, useEffect, useRef } from 'react'
import './App.css'

// Navigation Component
function Navigation({ isScrolled, mobileMenuOpen, setMobileMenuOpen }) {
  return (
    <nav className={`nav ${isScrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__container">
        <a href="#" className="nav__logo">
          <div className="nav__logo-icon">
            <svg viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2"/>
              <path d="M20 8L24 18H16L20 8Z" fill="var(--color-yellow)"/>
              <path d="M20 32L16 22H24L20 32Z" fill="var(--color-yellow)"/>
              <circle cx="20" cy="20" r="4" fill="var(--color-blue)"/>
            </svg>
          </div>
          <div className="nav__logo-text">
            <span className="nav__logo-name">THREE PHASES</span>
            <span className="nav__logo-tagline">Electrical Ltd</span>
          </div>
        </a>

        <div className={`nav__links ${mobileMenuOpen ? 'nav__links--open' : ''}`}>
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
          <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
          <a href="#projects" onClick={() => setMobileMenuOpen(false)}>Projects</a>
          <a href="#coverage" onClick={() => setMobileMenuOpen(false)}>Coverage</a>
          <a href="#contact" className="nav__cta" onClick={() => setMobileMenuOpen(false)}>Get Quote</a>
        </div>

        <button
          className={`nav__hamburger ${mobileMenuOpen ? 'nav__hamburger--open' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  )
}

// Hero Component
function Hero() {
  return (
    <section className="hero">
      <div className="hero__circuit"></div>
      <div className="hero__grid"></div>

      <div className="hero__content">
        <div className="hero__badges">
          <div className="hero__badge">
            <span className="hero__badge-number">23+</span>
            <span className="hero__badge-text">Years</span>
          </div>
          <div className="hero__badge">
            <span className="hero__badge-number">10+</span>
            <span className="hero__badge-text">Team</span>
          </div>
          <div className="hero__badge hero__badge--accent">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M13 3L4 14h7l-1 7 9-11h-7l1-7z"/>
            </svg>
            <span>24/7</span>
          </div>
        </div>

        <h1 className="hero__title">
          <span className="hero__title-line">Gloucestershire's</span>
          <span className="hero__title-line hero__title-line--accent">Trusted</span>
          <span className="hero__title-line">Electrical Contractors</span>
        </h1>

        <p className="hero__subtitle">
          Professional electrical services for domestic, commercial, and industrial projects.
          NICEIC approved with over two decades of excellence.
        </p>

        <div className="hero__ctas">
          <a href="#contact" className="btn btn--primary">
            <span>Get Free Quote</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
          <a href="tel:07870586701" className="btn btn--secondary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
            </svg>
            <span>Call Now</span>
          </a>
        </div>

        <div className="hero__certifications">
          <span className="hero__cert-label">Certified & Approved:</span>
          <div className="hero__cert-badges">
            <div className="hero__cert">NICEIC</div>
            <div className="hero__cert">Part P</div>
            <div className="hero__cert">18th Edition</div>
          </div>
        </div>
      </div>

      <div className="hero__visual">
        <div className="hero__visual-box">
          <div className="hero__visual-content">
            <svg viewBox="0 0 120 120" fill="none">
              <circle cx="60" cy="60" r="50" stroke="var(--color-blue)" strokeWidth="2" strokeDasharray="8 4"/>
              <path d="M60 20L70 50H50L60 20Z" fill="var(--color-yellow)"/>
              <path d="M60 100L50 70H70L60 100Z" fill="var(--color-yellow)"/>
              <circle cx="60" cy="60" r="15" fill="var(--color-blue)"/>
              <path d="M60 45L65 58H55L60 45Z" fill="white"/>
              <path d="M60 75L55 62H65L60 75Z" fill="white"/>
            </svg>
            <span>Three Phase Power</span>
          </div>
        </div>
      </div>
    </section>
  )
}

// About Component
function About() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className={`about ${isVisible ? 'about--visible' : ''}`} ref={sectionRef}>
      <div className="about__container">
        <div className="about__content">
          <span className="section-tag">About Us</span>
          <h2 className="about__title">
            Powering Gloucestershire<br/>
            <span className="text-accent">Since 2002</span>
          </h2>
          <div className="about__text">
            <p>
              Three Phases Electrical Ltd has grown from a one-man operation to an established
              electrical contracting company with over 10 skilled professionals. Under the
              leadership of Stuart Jones, we've built a reputation for reliability, quality
              workmanship, and exceptional customer service.
            </p>
            <p>
              From domestic rewires to large-scale industrial installations, we bring the same
              dedication to every project. Our team includes NICEIC approved electricians,
              each with extensive experience in their specialist areas.
            </p>
            <p>
              We pride ourselves on clear communication, competitive pricing, and completing
              projects on time and to the highest safety standards.
            </p>
          </div>
        </div>

        <div className="about__stats">
          <div className="about__stat">
            <div className="about__stat-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 6v6l4 2"/>
              </svg>
            </div>
            <span className="about__stat-number">23+</span>
            <span className="about__stat-label">Years Experience</span>
          </div>
          <div className="about__stat">
            <div className="about__stat-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
              </svg>
            </div>
            <span className="about__stat-number">10+</span>
            <span className="about__stat-label">Team Members</span>
          </div>
          <div className="about__stat">
            <div className="about__stat-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                <path d="M22 4L12 14.01l-3-3"/>
              </svg>
            </div>
            <span className="about__stat-number">500+</span>
            <span className="about__stat-label">Projects Completed</span>
          </div>
          <div className="about__stat">
            <div className="about__stat-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
            </div>
            <span className="about__stat-number">100%</span>
            <span className="about__stat-label">Satisfaction Rate</span>
          </div>
        </div>
      </div>
    </section>
  )
}

// Services Component
function Services() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [activeTab, setActiveTab] = useState('domestic')

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const services = {
    domestic: [
      { title: "Full Rewiring", desc: "Complete house rewires with minimal disruption" },
      { title: "Consumer Units", desc: "Fuse box upgrades to latest regulations" },
      { title: "Lighting Design", desc: "LED installations and smart lighting" },
      { title: "EV Chargers", desc: "Home charging point installation" },
      { title: "EICR Testing", desc: "Landlord certificates and safety checks" },
      { title: "Fault Finding", desc: "Rapid diagnosis and repair services" },
    ],
    commercial: [
      { title: "Office Fit-Outs", desc: "Complete electrical installations for offices" },
      { title: "Retail Lighting", desc: "Shop and showroom lighting solutions" },
      { title: "Emergency Lighting", desc: "Compliant emergency light systems" },
      { title: "Fire Alarms", desc: "Installation and maintenance" },
      { title: "Data Cabling", desc: "Cat5e/Cat6 network infrastructure" },
      { title: "Periodic Testing", desc: "Commercial inspection and testing" },
    ],
    industrial: [
      { title: "3-Phase Systems", desc: "High-power distribution installations" },
      { title: "Machinery Wiring", desc: "Industrial equipment connections" },
      { title: "Power Distribution", desc: "Switchgear and distribution boards" },
      { title: "Maintenance", desc: "Planned maintenance contracts" },
      { title: "Large Installations", desc: "Factory and warehouse projects" },
      { title: "Control Systems", desc: "PLC and automation wiring" },
    ]
  }

  return (
    <section id="services" className={`services ${isVisible ? 'services--visible' : ''}`} ref={sectionRef}>
      <div className="services__container">
        <div className="services__header">
          <span className="section-tag">Our Services</span>
          <h2 className="services__title">
            Complete Electrical<br/>
            <span className="text-accent">Solutions</span>
          </h2>
        </div>

        <div className="services__tabs">
          <button
            className={`services__tab ${activeTab === 'domestic' ? 'services__tab--active' : ''}`}
            onClick={() => setActiveTab('domestic')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
              <path d="M9 22V12h6v10"/>
            </svg>
            <span>Domestic</span>
          </button>
          <button
            className={`services__tab ${activeTab === 'commercial' ? 'services__tab--active' : ''}`}
            onClick={() => setActiveTab('commercial')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="4" y="4" width="16" height="16" rx="2"/>
              <rect x="9" y="9" width="6" height="6"/>
              <path d="M9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2"/>
            </svg>
            <span>Commercial</span>
          </button>
          <button
            className={`services__tab ${activeTab === 'industrial' ? 'services__tab--active' : ''}`}
            onClick={() => setActiveTab('industrial')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M2 20h20M5 20V8l5-4v16M10 20V4l9 4v12"/>
              <path d="M7 12h1M7 16h1M12 12h1M12 16h1M16 12h1M16 16h1"/>
            </svg>
            <span>Industrial</span>
          </button>
        </div>

        <div className="services__grid">
          {services[activeTab].map((service, index) => (
            <div key={index} className="service-card" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="service-card__number">{String(index + 1).padStart(2, '0')}</div>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__desc">{service.desc}</p>
              <a href="#contact" className="service-card__link">
                Get Quote
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Why Choose Us Component
function WhyChoose() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const reasons = [
    {
      icon: (
        <svg viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="2"/>
          <path d="M16 24l6 6 12-12" stroke="var(--color-blue)" strokeWidth="3"/>
        </svg>
      ),
      title: "NICEIC Approved",
      desc: "Fully accredited and regularly assessed to ensure the highest standards."
    },
    {
      icon: (
        <svg viewBox="0 0 48 48" fill="none">
          <path d="M24 4L28 16H40L30 24L34 36L24 28L14 36L18 24L8 16H20L24 4Z" stroke="currentColor" strokeWidth="2"/>
          <circle cx="24" cy="24" r="6" fill="var(--color-yellow)"/>
        </svg>
      ),
      title: "23+ Years Experience",
      desc: "Decades of expertise across domestic, commercial, and industrial projects."
    },
    {
      icon: (
        <svg viewBox="0 0 48 48" fill="none">
          <circle cx="18" cy="16" r="8" stroke="currentColor" strokeWidth="2"/>
          <circle cx="32" cy="16" r="6" stroke="currentColor" strokeWidth="2"/>
          <path d="M4 40v-4a10 10 0 0110-10h8a10 10 0 0110 10v4" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      title: "10+ Strong Team",
      desc: "Skilled electricians ready to handle projects of any scale."
    },
    {
      icon: (
        <svg viewBox="0 0 48 48" fill="none">
          <rect x="8" y="8" width="32" height="32" rx="4" stroke="currentColor" strokeWidth="2"/>
          <path d="M8 20h32" stroke="currentColor" strokeWidth="2"/>
          <path d="M16 28h8M16 34h16" stroke="var(--color-blue)" strokeWidth="2"/>
        </svg>
      ),
      title: "Transparent Pricing",
      desc: "Detailed quotes with no hidden costs. Fair and competitive rates."
    }
  ]

  return (
    <section className={`why-choose ${isVisible ? 'why-choose--visible' : ''}`} ref={sectionRef}>
      <div className="why-choose__container">
        <div className="why-choose__header">
          <span className="section-tag">Why Choose Us</span>
          <h2 className="why-choose__title">
            The Three Phases<br/>
            <span className="text-accent">Difference</span>
          </h2>
        </div>

        <div className="why-choose__grid">
          {reasons.map((reason, index) => (
            <div key={index} className="reason-card" style={{ animationDelay: `${index * 0.15}s` }}>
              <div className="reason-card__icon">{reason.icon}</div>
              <h3 className="reason-card__title">{reason.title}</h3>
              <p className="reason-card__desc">{reason.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Projects Component
function Projects() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const projects = [
    { type: "Commercial", title: "Office Complex", location: "Cheltenham", desc: "Complete electrical fit-out for 3-floor office" },
    { type: "Industrial", title: "Manufacturing Plant", location: "Gloucester", desc: "3-phase power installation and distribution" },
    { type: "Domestic", title: "Period Property", location: "Stroud", desc: "Full rewire with heritage considerations" },
    { type: "Commercial", title: "Retail Store", location: "Tewkesbury", desc: "LED lighting and emergency systems" },
    { type: "Industrial", title: "Warehouse", location: "Bishops Cleeve", desc: "High bay lighting and power distribution" },
    { type: "Domestic", title: "New Build", location: "Cirencester", desc: "Complete smart home installation" },
  ]

  return (
    <section id="projects" className={`projects ${isVisible ? 'projects--visible' : ''}`} ref={sectionRef}>
      <div className="projects__container">
        <div className="projects__header">
          <span className="section-tag">Recent Work</span>
          <h2 className="projects__title">
            Featured <span className="text-accent">Projects</span>
          </h2>
        </div>

        <div className="projects__grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="project-card__image">
                <div className="project-card__placeholder">
                  <svg viewBox="0 0 80 60" fill="none">
                    <rect width="80" height="60" fill="var(--color-light)"/>
                    <path d="M40 15L50 35H30L40 15Z" fill="var(--color-blue)" opacity="0.3"/>
                    <path d="M40 45L30 25H50L40 45Z" fill="var(--color-yellow)" opacity="0.5"/>
                  </svg>
                </div>
                <div className="project-card__type">{project.type}</div>
              </div>
              <div className="project-card__content">
                <h3 className="project-card__title">{project.title}</h3>
                <span className="project-card__location">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  {project.location}
                </span>
                <p className="project-card__desc">{project.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Testimonials Component
function Testimonials() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const testimonials = [
    {
      quote: "Three Phases handled our complete office rewire with minimal disruption to our business. Professional from start to finish, and the work was completed ahead of schedule.",
      name: "James Mitchell",
      role: "Business Owner",
      location: "Cheltenham"
    },
    {
      quote: "Stuart and his team installed our EV charger and upgraded our consumer unit. They explained everything clearly and left the place spotless. Highly recommend!",
      name: "Sarah Thompson",
      role: "Homeowner",
      location: "Bishops Cleeve"
    },
    {
      quote: "We use Three Phases for all our commercial properties. Reliable, competitively priced, and always available when we need them. A trustworthy contractor.",
      name: "Robert Davies",
      role: "Property Manager",
      location: "Gloucester"
    },
    {
      quote: "Excellent work on our warehouse lighting project. The energy savings from the LED upgrade have been significant. Very pleased with the results.",
      name: "Emma Wilson",
      role: "Operations Director",
      location: "Tewkesbury"
    }
  ]

  return (
    <section className={`testimonials ${isVisible ? 'testimonials--visible' : ''}`} ref={sectionRef}>
      <div className="testimonials__container">
        <div className="testimonials__header">
          <span className="section-tag">Testimonials</span>
          <h2 className="testimonials__title">
            What Our <span className="text-accent">Clients</span> Say
          </h2>
        </div>

        <div className="testimonials__grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="testimonial-card__stars">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} viewBox="0 0 24 24" fill="var(--color-yellow)">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                ))}
              </div>
              <p className="testimonial-card__quote">{testimonial.quote}</p>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">{testimonial.name.charAt(0)}</div>
                <div className="testimonial-card__info">
                  <span className="testimonial-card__name">{testimonial.name}</span>
                  <span className="testimonial-card__role">{testimonial.role}, {testimonial.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Coverage Component
function Coverage() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const areas = [
    "Gloucester", "Cheltenham", "Stroud", "Tewkesbury",
    "Cirencester", "Bishops Cleeve", "Quedgeley", "Churchdown",
    "Stonehouse", "Dursley", "Nailsworth", "Winchcombe"
  ]

  return (
    <section id="coverage" className={`coverage ${isVisible ? 'coverage--visible' : ''}`} ref={sectionRef}>
      <div className="coverage__container">
        <div className="coverage__content">
          <span className="section-tag">Service Area</span>
          <h2 className="coverage__title">
            Covering All of<br/>
            <span className="text-accent">Gloucestershire</span>
          </h2>
          <p className="coverage__text">
            Based in Bishops Cleeve, we provide electrical services throughout Gloucestershire
            and the surrounding areas. Whether you're in the heart of Gloucester or the Cotswolds
            countryside, we're ready to help.
          </p>

          <div className="coverage__areas">
            {areas.map((area, index) => (
              <span key={index} className="coverage__area">{area}</span>
            ))}
          </div>

          <a href="#contact" className="btn btn--primary">
            <span>Check Your Area</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>

        <div className="coverage__map">
          <div className="coverage__map-placeholder">
            <svg viewBox="0 0 200 200" fill="none">
              <circle cx="100" cy="100" r="80" stroke="var(--color-blue)" strokeWidth="2" strokeDasharray="8 4"/>
              <circle cx="100" cy="100" r="50" stroke="var(--color-blue)" strokeWidth="1" strokeDasharray="4 4" opacity="0.5"/>
              <circle cx="100" cy="100" r="20" fill="var(--color-blue)" opacity="0.2"/>
              <circle cx="100" cy="100" r="8" fill="var(--color-yellow)"/>
              <text x="100" y="140" textAnchor="middle" fill="var(--color-blue)" fontSize="12" fontFamily="var(--font-mono)">BISHOPS CLEEVE</text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}

// Contact Component
function Contact() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', service: '', message: ''
  })

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your enquiry! We will be in touch within 24 hours.')
  }

  return (
    <section id="contact" className={`contact ${isVisible ? 'contact--visible' : ''}`} ref={sectionRef}>
      <div className="contact__container">
        <div className="contact__info">
          <span className="section-tag">Get In Touch</span>
          <h2 className="contact__title">
            Request a<br/>
            <span className="text-accent">Free Quote</span>
          </h2>
          <p className="contact__text">
            Need an electrician? Get in touch for a free, no-obligation quote.
            We respond to all enquiries within 24 hours.
          </p>

          <div className="contact__methods">
            <a href="tel:07870586701" className="contact__method">
              <div className="contact__method-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
                </svg>
              </div>
              <div className="contact__method-text">
                <span className="contact__method-label">Call Us</span>
                <span className="contact__method-value">07870 586 701</span>
              </div>
            </a>

            <a href="mailto:info@threephaseselectrical.co.uk" className="contact__method">
              <div className="contact__method-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="M22 6l-10 7L2 6"/>
                </svg>
              </div>
              <div className="contact__method-text">
                <span className="contact__method-label">Email Us</span>
                <span className="contact__method-value">info@threephaseselectrical.co.uk</span>
              </div>
            </a>

            <div className="contact__method">
              <div className="contact__method-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div className="contact__method-text">
                <span className="contact__method-label">Address</span>
                <span className="contact__method-value">Bishops Cleeve, Cheltenham GL52</span>
              </div>
            </div>
          </div>

          <div className="contact__emergency">
            <svg viewBox="0 0 24 24" fill="var(--color-yellow)">
              <path d="M13 3L4 14h7l-1 7 9-11h-7l1-7z"/>
            </svg>
            <span>24/7 Emergency Call-Out Available</span>
          </div>
        </div>

        <form className="contact__form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Your Name *</label>
            <input
              type="text"
              id="name"
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="John Smith"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                required
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                placeholder="07XXX XXXXXX"
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="john@example.com"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="service">Service Required *</label>
            <select
              id="service"
              required
              value={formData.service}
              onChange={(e) => setFormData({...formData, service: e.target.value})}
            >
              <option value="">Select a service...</option>
              <optgroup label="Domestic">
                <option value="rewiring">Full Rewiring</option>
                <option value="consumer-unit">Consumer Unit Upgrade</option>
                <option value="lighting">Lighting Installation</option>
                <option value="ev-charger">EV Charger</option>
                <option value="eicr">EICR / Landlord Certificate</option>
                <option value="fault-finding">Fault Finding & Repairs</option>
              </optgroup>
              <optgroup label="Commercial">
                <option value="office">Office Fit-Out</option>
                <option value="emergency-lighting">Emergency Lighting</option>
                <option value="fire-alarm">Fire Alarm Systems</option>
                <option value="data-cabling">Data Cabling</option>
              </optgroup>
              <optgroup label="Industrial">
                <option value="3-phase">3-Phase Installation</option>
                <option value="machinery">Machinery Wiring</option>
                <option value="maintenance">Maintenance Contract</option>
              </optgroup>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="message">Project Details</label>
            <textarea
              id="message"
              rows="4"
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              placeholder="Tell us about your project..."
            ></textarea>
          </div>

          <button type="submit" className="btn btn--primary btn--full">
            <span>Send Enquiry</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>

          <p className="contact__form-note">
            We'll respond within 24 hours with a detailed quote.
          </p>
        </form>
      </div>
    </section>
  )
}

// Footer Component
function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__main">
          <div className="footer__brand">
            <div className="footer__logo">
              <svg viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2"/>
                <path d="M20 8L24 18H16L20 8Z" fill="var(--color-yellow)"/>
                <path d="M20 32L16 22H24L20 32Z" fill="var(--color-yellow)"/>
                <circle cx="20" cy="20" r="4" fill="var(--color-blue)"/>
              </svg>
              <span>THREE PHASES ELECTRICAL</span>
            </div>
            <p>Professional electrical contractors serving Gloucestershire since 2002. NICEIC approved.</p>
          </div>

          <div className="footer__links">
            <div className="footer__column">
              <h4>Services</h4>
              <a href="#services">Domestic</a>
              <a href="#services">Commercial</a>
              <a href="#services">Industrial</a>
              <a href="#services">Emergency</a>
            </div>
            <div className="footer__column">
              <h4>Company</h4>
              <a href="#about">About Us</a>
              <a href="#projects">Projects</a>
              <a href="#coverage">Coverage</a>
              <a href="#contact">Contact</a>
            </div>
            <div className="footer__column">
              <h4>Contact</h4>
              <span>07870 586 701</span>
              <span>info@threephaseselectrical.co.uk</span>
              <span>Bishops Cleeve, GL52</span>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; 2024 Three Phases Electrical Ltd. Company No. 09931080. All rights reserved.</p>
          <div className="footer__certs">
            <span>NICEIC</span>
            <span>Part P</span>
            <span>18th Edition</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

// Main App Component
function App() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="app">
      <Navigation
        isScrolled={isScrolled}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />
      <Hero />
      <About />
      <Services />
      <WhyChoose />
      <Projects />
      <Testimonials />
      <Coverage />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
