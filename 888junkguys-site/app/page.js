const services = [
  {
    title: 'Junk Removal',
    description:
      'Fast pickup for furniture, mattresses, boxes, appliances, and general household junk.',
  },
  {
    title: 'Property Cleanouts',
    description:
      'Full garage, basement, attic, storage unit, rental, and estate cleanout services.',
  },
  {
    title: 'Demo & Hauling',
    description:
      'Light demolition and debris hauling for sheds, playsets, fencing, and renovation waste.',
  },
  {
    title: 'Commercial Removal',
    description:
      'Office, retail, and job-site junk removal with dependable scheduling and clean execution.',
  },
];

const highlights = [
  'Same-day or next-day availability',
  'Upfront pricing with no surprises',
  'Residential and commercial service',
  'Fast, professional crews',
];

const steps = [
  {
    title: 'Get a Quote',
    description: 'Call, text, or email us for a fast estimate.',
  },
  {
    title: 'We Show Up',
    description: 'Our crew arrives on time, confirms the job, and gets right to work.',
  },
  {
    title: 'Junk Gone',
    description: 'We haul everything away so your space is clean, clear, and ready to use.',
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <div className="container nav-wrap">
          <div>
            <div className="brand">888JunkGuys</div>
            <div className="tagline">Fast • Affordable • Reliable</div>
          </div>

          <nav className="nav-links">
            <a href="#services">Services</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#why-us">Why Us</a>
            <a href="#contact">Contact</a>
            <a className="btn btn-primary" href="mailto:Contact@888JunkGuys.com">
              Get a Quote
            </a>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="hero-bg" />
        <div className="container hero-grid">
          <div>
            <div className="pill">Chicagoland Junk Removal You Can Count On</div>
            <h1>We remove the junk so you can get your space back.</h1>
            <p className="hero-copy">
              From single-item pickups to full property cleanouts, 888JunkGuys makes junk
              removal simple, fast, and stress-free across the Chicagoland area.
            </p>
            <div className="cta-row">
              <a className="btn btn-primary" href="#contact">
                Get Free Quote
              </a>
              <a className="btn btn-secondary" href="mailto:Contact@888JunkGuys.com">
                Email Us
              </a>
            </div>
          </div>

          <div className="stack">
            <div className="card light-card">
              <p className="eyebrow blue">What We Take</p>
              <div className="take-grid">
                <div>Furniture</div>
                <div>Appliances</div>
                <div>Mattresses</div>
                <div>Yard Waste</div>
                <div>Construction Debris</div>
                <div>General Clutter</div>
              </div>
            </div>

            <div className="card gradient-card">
              <p className="eyebrow muted">Need it gone fast?</p>
              <h3>Same-day service available in many areas.</h3>
              <p>
                Send photos and we’ll get you a fast quote and the soonest available pickup
                window.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="why-us" className="section tinted">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Why 888JunkGuys</p>
            <h2>Simple service. Strong communication. Clean results.</h2>
          </div>
          <div className="feature-grid four">
            {highlights.map((item) => (
              <div key={item} className="card bordered">
                <p className="feature-text">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Services</p>
            <h2>Removal services for homes, businesses, and job sites.</h2>
          </div>
          <div className="feature-grid four">
            {services.map((service) => (
              <div key={service.title} className="card bordered">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="section section-gradient">
        <div className="container">
          <div className="section-head white">
            <p className="eyebrow muted">How It Works</p>
            <h2>Three easy steps.</h2>
          </div>
          <div className="feature-grid three">
            {steps.map((step, index) => (
              <div key={step.title} className="card glass">
                <p className="step-label">Step {index + 1}</p>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container contact-shell">
          <div>
            <p className="eyebrow">Get Started</p>
            <h2>Ready to clear the junk out?</h2>
            <p className="contact-copy">
              Reach out for a fast quote and let us know what needs to go. We’ll help you get
              it handled quickly anywhere in the Chicagoland area.
            </p>
          </div>

          <div className="card contact-card">
            <div className="contact-list">
              <p>
                <strong>Email:</strong> Contact@888JunkGuys.com
              </p>
              <p>
                <strong>Hours:</strong> 7 days a week
              </p>
              <p>
                <strong>Service Area:</strong> Chicagoland Area
              </p>
            </div>
            <div className="cta-row contact-actions">
              <a className="btn btn-primary" href="mailto:Contact@888JunkGuys.com">
                Get a Quote
              </a>
              <a className="btn btn-outline" href="mailto:Contact@888JunkGuys.com">
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
