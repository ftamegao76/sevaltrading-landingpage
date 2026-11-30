import { useEffect, useRef, useState } from "react";

function Arrow({ diagonal = false, className = "" }: { diagonal?: boolean; className?: string }) {
  return (
    <svg
      className={className}
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      {diagonal ? <path d="M6 18 18 6M6 6h12v12" /> : <path d="M4 12h15m-6-6 6 6-6 6" />}
    </svg>
  );
}

function Globe({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <ellipse cx="12" cy="12" rx="4" ry="9" />
      <path d="M3 12h18M5 7h14M5 17h14" />
    </svg>
  );
}

const services = [
  {
    title: "Trading & brokerage",
    category: "GLOBAL SOURCING",
    image: "/images/containers.jpg",
    alt: "Shipping containers at an international port",
    description: "Competitive products. Trusted origins. A world of opportunity.",
    detail:
      "We offer competitive, high-quality products to meet your company's requirements. Our wide range includes beans, spices, commodities, poultry, fruits and vegetables—both dried and frozen—from many origins.",
  },
  {
    title: "Coffee & spices",
    category: "QUALITY AT THE SOURCE",
    image: "/images/coffee.jpg",
    alt: "Freshly roasted coffee beans",
    description: "Exceptional products, carefully sourced from around the world.",
    detail:
      "Solid experience in green coffee sales, black pepper, cloves and many other spices from several origins means that you will always get fresh products from your desired origin.",
  },
  {
    title: "International marketing",
    category: "STRATEGY THAT CONNECTS",
    image: "/images/team.jpg",
    alt: "Business professionals collaborating on a strategy",
    description: "Local understanding. Global perspective. Meaningful connections.",
    detail:
      "We offer strategic planning, market research, decision-making information and market intelligence related to your product. With proven results, we add value to your product and support key business decisions.",
  },
  {
    title: "Business planning",
    category: "A CLEAR PATH FORWARD",
    description: "The right product, in the right market, with the right plan.",
    detail:
      "Whatever your company's goal, your final result should be profit. We help you achieve this through strategic business planning and by marketing your product in the correct markets and in the proper way.",
  },
  {
    title: "Fairs, exhibitions & events",
    category: "MAKE YOUR PRESENCE FELT",
    description: "Bring your business to the world's most important meeting places.",
    detail:
      "We help your company take part in major international exhibitions and fairs. Our services include business card representation, booth reservation and set-up, booth design, material handling and logistics, as well as corporate events.",
  },
  {
    title: "Business matchmaking",
    category: "THE RIGHT CONNECTION",
    description: "Opening doors to partnerships, new markets and sales.",
    detail:
      "Our experience in business rounds, company matchmaking, contract negotiations, official international trade missions and networking at embassies, chambers of commerce and export/import agencies facilitates the promotion and sale of your product in your chosen market.",
  },
];

const team = [
  {
    name: "Felipe A. Tamegao L Barros",
    role: "General Director",
    email: "felipe@sevaltrading.com",
    phone: "+1-424-249-2834",
    image: "a27056_80aef3fc09744cf0a093dc6c512c1224~mv2.jpg",
    bio: "Graduated in International Business in Brazil, with an MBA from Universidade de São Paulo (USP), postgraduate study in Internet Marketing Strategy at Harvard University HESA, and international relations courses at Leiden University and the University of Geneva. He has more than 15 years of experience in trading, business and marketing, organizing business rounds, trade missions and sales generation.",
  },
  {
    name: "Renata Porteiro",
    role: "Spain Manager",
    email: "renata@sevaltrading.com",
    phone: "+34-669-15-97-47",
    image: "a27056_dafd15f73e7b414893815097a4a8532a~mv2.jpg",
    bio: "Graduated in International Trade at ICEX, the Spanish Government Institute for Foreign Trade, with an MBA from IE Business School Madrid. Experienced in customer and product research, B2B and international trade negotiations. Her expertise includes European market analysis, strategic planning and business monitoring, with extensive experience in Latin American and Asian markets.",
  },
  {
    name: "Diego Cabral",
    role: "Marketing",
    email: "diego@sevaltrading.com",
    phone: "+34-692-09-58-11",
    image: "a27056_4a2c4bb6d4ee425c84edb09bc687c4d9~mv2.jpg",
    bio: "An advertising professional with a degree in social communication from Anhembi Morumbi and a master's in special projects management and copywriting from ESPM. He studied cinema in Spain and creative art in London, and has 17 years of strategic and creative planning experience. He has organized major exhibitions, fairs and events throughout Brazil for companies including Mercedes-Benz, Unilever, Philips, Bayer and Diageo.",
  },
];

type Detail = { title: string; text: string; eyebrow: string; email?: string; phone?: string };

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [allServices, setAllServices] = useState(false);
  const [detail, setDetail] = useState<Detail | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (detail) dialog.current?.showModal();
    else dialog.current?.close();
  }, [detail]);

  useEffect(() => {
    if (!detail) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [detail]);

  const navItems = [
    ["Home", "#home"],
    ["About us", "#about"],
    ["Our services", "#services"],
    ["Market news", "#news"],
  ];

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <a href="#home" className="brand" aria-label="Seval Trading home">
          <img src="/images/seval-logo.svg" alt="Seval Trading — Seal deals across borders" />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([label, href], i) => (
            <a className={i === 0 ? "home-link" : ""} key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <a className="button header-contact" href="#contact">
          Let’s talk <Arrow diagonal />
        </a>
        <button
          className="menu-button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /> <span className={menuOpen ? "short" : ""} />
        </button>
        {menuOpen && (
          <nav id="mobile-menu" className="mobile-nav" aria-label="Mobile navigation">
            {[...navItems, ["Let’s talk", "#contact"]].map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                {label}
                <Arrow diagonal />
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="main">
        <section id="home" className="hero">
          <img
            className="hero-image"
            src="/images/trading-hero.png"
            alt="Cargo ship crossing the open ocean"
            fetchPriority="high"
          />
          <div className="hero-shade" />
          <div className="hero-content">
            <div className="eyebrow hero-eyebrow">
              <span className="status-dot" /> YOUR PARTNER IN GLOBAL BUSINESS
            </div>
            <h1>
              Great connections.
              <br />
              Global <span>possibilities.</span>
            </h1>
            <p>
              International marketing, trading and consulting.
              <br className="desktop-break" /> Bringing markets, people and opportunities together.
            </p>
            <div className="hero-actions">
              <a href="#services" className="button mint-button">
                Explore our services <Arrow diagonal />
              </a>
              <a className="hero-text-link" href="#about">
                Get to know Seval <Arrow />
              </a>
            </div>
          </div>
          <div className="hero-bottom">
            <span>LOCAL EXPERTISE. WORLDWIDE REACH.</span>
            <a href="#about">
              Discover what connects us <span className="down-arrow">↓</span>
            </a>
          </div>
          <div className="hero-coordinate">
            <span className="coordinate-cross">+</span> CONNECTING BUSINESS
            <br />
            <span>ACROSS BORDERS</span>
          </div>
        </section>

        <section className="trust-strip" aria-label="Our global reach">
          <p>
            Rooted in experience.
            <br />
            <strong>Connected to the world.</strong>
          </p>
          <div className="trust-item">
            <Globe />
            <span>
              Brazil <i /> United States <i /> Spain
            </span>
          </div>
          <div className="trust-experience">
            <svg
              className="small-star"
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M16 2v28M2 16h28M6 6l20 20M6 26 26 6" />
            </svg>
            <span>
              15+ years of
              <br />
              <strong>international experience</strong>
            </span>
          </div>
          <div className="trust-languages">
            <span>One global perspective.</span>
            <strong>Five languages. Endless possibilities.</strong>
          </div>
        </section>

        <section id="services" className="section services-section">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span className="little-line" /> WHAT WE DO
              </div>
              <h2>
                Your ambition.
                <br />
                <span>Our global expertise.</span>
              </h2>
            </div>
            <div className="section-intro">
              <p>
                From sourcing exceptional products to finding the right partners, we help your
                business move forward.
              </p>
              <button
                className="text-link"
                onClick={() => setAllServices(!allServices)}
                aria-expanded={allServices}
                aria-controls="services-grid"
              >
                {allServices ? "Show core services" : "Discover all services"}
                <Arrow diagonal />
              </button>
            </div>
          </div>
          <div className="service-grid" id="services-grid">
            {services.slice(0, allServices ? 6 : 3).map((service, i) => (
              <article
                className={`service-card ${!service.image ? "extra-service" : ""}`}
                key={service.title}
              >
                {service.image ? (
                  <div className="service-image">
                    <img src={service.image} alt={service.alt} loading="lazy" />
                    <span className="image-number">0{i + 1}</span>
                  </div>
                ) : (
                  <span className="extra-number">0{i + 1}</span>
                )}
                <div className="service-body">
                  <span className="card-eyebrow">{service.category}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <button
                    className="card-link"
                    onClick={() =>
                      setDetail({
                        title: service.title,
                        text: service.detail,
                        eyebrow: service.category,
                      })
                    }
                  >
                    Explore service
                    <span className="circle-arrow">
                      <Arrow diagonal />
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
          <div className="services-note">
            <span className="status-dot" />
            <span>Connecting the right products, people and markets.</span>
            <a href="#contact">
              Let’s find your next opportunity <Arrow />
            </a>
          </div>
        </section>

        <section id="about" className="about-section section">
          <div className="about-visual">
            <img
              src="/images/team.jpg"
              alt="An international team working together"
              loading="lazy"
            />
            <div className="about-caption">
              <Globe />
              <span>
                A world of experience.
                <br />
                <strong>A personal approach.</strong>
              </span>
            </div>
            <div className="about-stamp">
              15<span>+</span>
              <small>
                YEARS CONNECTING
                <br />
                GLOBAL MARKETS
              </small>
            </div>
          </div>
          <div className="about-copy">
            <div className="eyebrow">
              <span className="little-line" /> BEYOND BORDERS, BUILT ON TRUST
            </div>
            <h2>
              Global business.
              <br />
              <span>Human connections.</span>
            </h2>
            <p>
              For more than 15 years, we have connected companies and opportunities across the
              Americas, Europe and the Middle East.
            </p>
            <p>
              Our experience with Brazil’s Ministry of Foreign Affairs, the Arab Brazilian Chamber
              of Commerce and institutions such as the United Nations gives our customers global
              reach from dedicated bases in Brazil, the United States and Spain.
            </p>
            <div className="language-note">
              <Globe />
              <p>
                We speak your language.<span>Arabic · Portuguese · Spanish · English · French</span>
              </p>
            </div>
            <a className="text-link" href="#team">
              Meet the people behind Seval <Arrow diagonal />
            </a>
          </div>
        </section>

        <section id="team" className="section team-section">
          <div className="section-heading compact-heading">
            <div>
              <div className="eyebrow">
                <span className="little-line" /> OUR TEAM
              </div>
              <h2>
                Expertise with <span>a personal touch.</span>
              </h2>
            </div>
            <p className="team-intro">
              International experience, leading academic backgrounds and a shared commitment to your
              business.
            </p>
          </div>
          <div className="team-grid">
            {team.map((person) => (
              <button
                key={person.name}
                className="person-card"
                onClick={() =>
                  setDetail({
                    title: person.name,
                    text: person.bio,
                    eyebrow: person.role,
                    email: person.email,
                    phone: person.phone,
                  })
                }
              >
                <img
                  src={`https://static.wixstatic.com/media/${person.image}`}
                  alt=""
                  loading="lazy"
                />
                <span>
                  <strong>{person.name}</strong>
                  <small>{person.role}</small>
                </span>
                <Arrow diagonal />
              </button>
            ))}
          </div>
        </section>

        <section id="news" className="section news-section">
          <div className="news-intro">
            <div className="eyebrow">
              <span className="little-line" /> MARKET NEWS
            </div>
            <h2>
              A world in motion.
              <br />
              <span>Stay in the know.</span>
            </h2>
            <p>Perspectives from international markets to keep your business connected.</p>
          </div>
          <a
            className="news-card"
            href="https://www.sevaltrading.com/single-post/2018/06/13/cotton-world-markets-and-trade"
            target="_blank"
            rel="noreferrer"
          >
            <img src="/images/cotton.jpg" alt="Cotton plants in a field" loading="lazy" />
            <div>
              <span className="card-eyebrow">
                COMMODITIES <span>·</span> MARKET INSIGHTS
              </span>
              <h3>Cotton: World Markets and Trade</h3>
              <p>Explore the latest perspectives from the original Seval Trading market news.</p>
              <span className="text-link">
                Read article <Arrow diagonal />
              </span>
            </div>
          </a>
        </section>

        <section id="contact" className="contact-section">
          <div className="contact-top">
            <div>
              <div className="eyebrow">
                <span className="status-dot" /> YOUR NEXT OPPORTUNITY STARTS HERE
              </div>
              <h2>
                Let’s make the
                <br />
                <span>world your market.</span>
              </h2>
              <p>
                Need more details? We are here to assist.
                <br />
                Contact us by phone, email or through our social channels.
              </p>
            </div>
            <a className="button mint-button" href="mailto:felipe@sevaltrading.com">
              Let’s start a conversation <Arrow diagonal />
            </a>
          </div>
          <div className="contact-details">
            <div>
              <span className="contact-label">SÃO PAULO, BRAZIL</span>
              <p>
                Av. Europa, 593 · Jardim Europa
                <br />
                São Paulo, SP · 01449-001
              </p>
            </div>
            <div>
              <span className="contact-label">SÃO JOSÉ DOS CAMPOS, BRAZIL</span>
              <p>
                Av. São João, 2405 · Sala 16-103
                <br />
                São José dos Campos, SP · 12242-750
              </p>
            </div>
            <div>
              <span className="contact-label">GIVE US A CALL</span>
              <a href="tel:+5512997158669">+55 12 99715 8669</a>
              <a href="tel:+18187321817">+1 818 732 1817</a>
            </div>
            <div>
              <span className="contact-label">LET’S CONNECT</span>
              <a href="https://wa.me/14242492834" target="_blank" rel="noreferrer">
                WhatsApp <Arrow diagonal />
              </a>
              <a href="mailto:felipe@sevaltrading.com">felipe@sevaltrading.com</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <a href="#home" className="footer-brand">
          <img src="/images/seval-logo.svg" alt="Seval Trading" />
        </a>
        <span className="footer-tagline">Seal deals across borders.</span>
        <div className="social-links">
          <a href="https://www.linkedin.com/company/seval-trading" target="_blank" rel="noreferrer">
            LinkedIn <Arrow diagonal />
          </a>
          <a href="https://www.facebook.com/sevaltrading/" target="_blank" rel="noreferrer">
            Facebook <Arrow diagonal />
          </a>
        </div>
        <small>© {new Date().getFullYear()} Seval Trading · FTB Group</small>
        <a className="back-top" href="#home" aria-label="Back to top">
          ↑
        </a>
      </footer>

      <dialog
        ref={dialog}
        className="detail-dialog"
        aria-labelledby="detail-title"
        onCancel={() => setDetail(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setDetail(null);
        }}
        onClose={() => setDetail(null)}
      >
        {detail && (
          <div className="dialog-inner">
            <button
              className="dialog-close"
              aria-label="Close details"
              onClick={() => setDetail(null)}
            >
              ×
            </button>
            <span className="eyebrow">{detail.eyebrow}</span>
            <h2 id="detail-title">{detail.title}</h2>
            <p>{detail.text}</p>
            {detail.email && (
              <div className="dialog-contact">
                <a href={`mailto:${detail.email}`}>{detail.email}</a>
                <a href={`tel:${detail.phone?.replace(/-/g, "")}`}>{detail.phone}</a>
              </div>
            )}
            <a
              className="button"
              href={detail.email ? `mailto:${detail.email}` : "mailto:felipe@sevaltrading.com"}
            >
              Get in touch <Arrow diagonal />
            </a>
          </div>
        )}
      </dialog>
    </>
  );
}
