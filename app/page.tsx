import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata = {
  title: "Lumina Studio — Digital Agency",
  description:
    "Lumina Studio is a premium digital agency crafting calm, conversion-focused digital experiences for modern product teams.",
};

export default function HomePage() {
  return (
    <>
      <Header activePage="home" />
      <ScrollReveal />

      <main id="top">
        {/* HERO */}
        <section className="hero" aria-labelledby="hero-heading">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow">Premium digital agency</div>
              <h1 id="hero-heading">
                Design that <span className="accent">converts</span>.
              </h1>
              <p className="hero-subtitle">
                Lumina Studio partners with growth-stage teams to design calm,
                high-trust digital experiences that move the right metrics.
              </p>
              <div className="hero-actions">
                <a href="#contact" className="button button-primary">
                  Book a call
                </a>
                <a href="#work" className="button button-ghost">
                  View work
                </a>
              </div>
              <div className="hero-meta" aria-label="Key metrics">
                <div>
                  <span className="hero-meta-label">Average uplift</span>
                  <span className="hero-meta-value">+32%</span>
                </div>
                <div>
                  <span className="hero-meta-label">Projects shipped</span>
                  <span className="hero-meta-value">120+</span>
                </div>
                <div>
                  <span className="hero-meta-label">Partner NPS</span>
                  <span className="hero-meta-value">92</span>
                </div>
              </div>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <div className="hero-card hero-card-composition">
                <div className="hero-card-top">
                  <span className="hero-pill">Revenue</span>
                  <span className="hero-pill hero-pill-soft">Engagement</span>
                </div>
                <div className="hero-card-graph">
                  <div className="hero-bar hero-bar-1"></div>
                  <div className="hero-bar hero-bar-2"></div>
                  <div className="hero-bar hero-bar-3"></div>
                  <div className="hero-bar hero-bar-4"></div>
                </div>
                <div className="hero-card-footer">
                  <span className="hero-chip">+32% conversion</span>
                  <span className="hero-chip hero-chip-muted">90-day window</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SELECTED WORK */}
        <section id="work" className="section">
          <div className="container">
            <header className="section-header">
              <h2>Selected work</h2>
              <p>
                A snapshot of recent collaborations where strategy, design and
                implementation led to measurable outcomes.
              </p>
            </header>
            <div className="work-grid">
              <article className="work-card">
                <div className="work-body">
                  <h3>Project Horizon — FinTech platform</h3>
                  <p>
                    Redefined an enterprise analytics dashboard, increasing product
                    adoption, depth of use and customer satisfaction.
                  </p>
                  <dl className="work-metrics">
                    <div>
                      <dt>Conversion rate</dt>
                      <dd>+45%</dd>
                    </div>
                    <div>
                      <dt>Time-to-value</dt>
                      <dd>-32%</dd>
                    </div>
                    <div>
                      <dt>Engagement</dt>
                      <dd>+29%</dd>
                    </div>
                  </dl>
                  <Link href="/work" className="work-link">
                    View full case study
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="section section-alt">
          <div className="container">
            <header className="section-header">
              <h2>Services designed to scale with you</h2>
              <p>
                Senior-only support across product, marketing and growth — built
                to plug into your team with low overhead.
              </p>
            </header>
            <div className="service-grid">
              <article className="service-card">
                <h3>Digital platforms</h3>
                <p>
                  High-performance marketing sites and product experiences
                  engineered for clarity and conversion.
                </p>
              </article>
              <article className="service-card">
                <h3>Brand &amp; identity</h3>
                <p>
                  Cohesive visual systems that stay sharp across every touchpoint
                  and channel.
                </p>
              </article>
              <article className="service-card">
                <h3>Product design</h3>
                <p>
                  Interfaces, design systems and UX patterns that help teams ship
                  calmly and consistently.
                </p>
              </article>
              <article className="service-card">
                <h3>Conversion programs</h3>
                <p>
                  Experiment-led roadmaps for key funnels tied to clear metrics
                  and decisions.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section id="process" className="section">
          <div className="container">
            <header className="section-header">
              <h2>A calm, senior-led process</h2>
              <p>Three clear phases. No noise, no endless decks.</p>
            </header>
            <ol className="process-steps">
              <li>
                <h3>01 — Discovery</h3>
                <p>
                  We align on goals, constraints and timing in one focused working
                  session.
                </p>
              </li>
              <li>
                <h3>02 — Direction</h3>
                <p>
                  We explore a few sharp directions, then commit to a path the
                  team believes in.
                </p>
              </li>
              <li>
                <h3>03 — Design &amp; delivery</h3>
                <p>
                  We ship detailed, implementation-ready design with clear
                  rationale and handoff.
                </p>
              </li>
              <li>
                <h3>04 — Launch &amp; iterate</h3>
                <p>
                  We support rollout, testing and refinement based on live
                  performance.
                </p>
              </li>
            </ol>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section section-alt">
          <div className="container about-grid">
            <div>
              <header className="section-header section-header-left">
                <h2>About Lumina Studio</h2>
                <p>
                  A compact, senior team focused on building digital experiences
                  your customers remember for the right reasons.
                </p>
              </header>
            </div>
            <div className="about-details">
              <ul className="about-list">
                <li>Senior-only team with startup and enterprise experience.</li>
                <li>Deep partnerships with product, marketing and growth leads.</li>
                <li>Remote-first with clear, predictable communication.</li>
                <li>Transparent scopes and pricing — no surprises.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* CONTACT / FINAL CTA */}
        <section id="contact" className="section section-emphasis">
          <div className="container contact-inner">
            <div>
              <h2>Ready to launch something premium?</h2>
              <p>
                Share a link to your product and timing. We reply within one
                business day with a simple, no-obligation next step.
              </p>
            </div>
            <form className="contact-form" aria-label="Project inquiry form">
              <div className="form-row">
                <label>
                  Name
                  <input type="text" name="name" placeholder="Alex Johnson" />
                </label>
                <label>
                  Company
                  <input type="text" name="company" placeholder="Acme Inc." />
                </label>
              </div>
              <div className="form-row">
                <label>
                  Email
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                  />
                </label>
                <label>
                  Timeline
                  <input
                    type="text"
                    name="timeline"
                    placeholder="e.g. 6–8 weeks"
                  />
                </label>
              </div>
              <label>
                What are you hoping to ship?
                <textarea
                  name="details"
                  rows={4}
                  placeholder="Link your product and share a short brief."
                ></textarea>
              </label>
              <button type="submit" className="button button-primary">
                Book a call
              </button>
              <p className="form-note">
                Demo-only form — connect it to your CRM or email provider of
                choice.
              </p>
            </form>
          </div>
        </section>
      </main>

      <Footer context="home" />
    </>
  );
}
