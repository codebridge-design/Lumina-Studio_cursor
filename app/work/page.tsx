import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata = {
  title: "Project Horizon — Lumina Studio",
  description:
    "Case study from Lumina Studio: elevating a FinTech analytics platform into a calm, conversion-focused product.",
};

export default function WorkPage() {
  return (
    <>
      <Header activePage="work" />
      <ScrollReveal />

      <main>
        {/* HERO */}
        <section className="section case-hero" aria-labelledby="case-hero-title">
          <div className="container">
            <p className="eyebrow">Case study</p>
            <h1 id="case-hero-title">
              Project Horizon: Elevating FinTech experiences
            </h1>
            <p className="hero-subtitle case-subtitle">
              Lumina Studio partnered with a growth-stage FinTech company to
              redesign their analytics platform, turning an underused dashboard
              into a daily decision-making ritual.
            </p>
            <div className="case-meta" aria-label="Project details">
              <div>
                <span className="hero-meta-label">Client</span>
                <span className="hero-meta-value">Confidential FinTech brand</span>
              </div>
              <div>
                <span className="hero-meta-label">Engagement</span>
                <span className="hero-meta-value">Product redesign</span>
              </div>
              <div>
                <span className="hero-meta-label">Timeline</span>
                <span className="hero-meta-value">16 weeks</span>
              </div>
            </div>
          </div>
        </section>

        {/* VISUAL OVERVIEW */}
        <section className="section section-alt" aria-label="Product visuals">
          <div className="container">
            <div className="case-visual-large">
              <div className="case-visual-top-row">
                <div className="case-pill case-pill-soft">Overview</div>
                <div className="case-pill">Accounts</div>
                <div className="case-pill">Performance</div>
              </div>
              <div className="case-visual-main">
                <div className="case-visual-chart"></div>
                <div className="case-visual-sidebar">
                  <div className="case-visual-tile"></div>
                  <div className="case-visual-tile"></div>
                  <div className="case-visual-tile"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* METRICS */}
        <section className="section" aria-label="Outcome metrics">
          <div className="container">
            <div className="metrics-grid">
              <article className="metric-card">
                <h3>+45%</h3>
                <p>Increase in sign-ups to funded accounts after launch.</p>
              </article>
              <article className="metric-card">
                <h3>1.2&times;</h3>
                <p>Increase in average session depth across key segments.</p>
              </article>
              <article className="metric-card">
                <h3>+29%</h3>
                <p>Lift in dashboard engagement for power users.</p>
              </article>
              <article className="metric-card">
                <h3>2</h3>
                <p>Major product experiments shipped per month.</p>
              </article>
            </div>
          </div>
        </section>

        {/* STORY */}
        <section className="section section-alt" aria-label="Challenge and approach">
          <div className="container case-columns">
            <article>
              <h2>The challenge</h2>
              <p>
                The analytics product held powerful data, but the existing
                interface left users overwhelmed. Activation lagged, most features
                went undiscovered and the sales team struggled to demo the
                product&apos;s full value.
              </p>
              <p>
                The goal was to create a more approachable, high-confidence
                experience that clearly surfaced business-critical metrics while
                still supporting deep exploration.
              </p>
            </article>
            <article>
              <h2>Our approach</h2>
              <p>
                We mapped high-intent user journeys, consolidated fragmented views
                and introduced a focused information hierarchy. Motion and
                micro-interactions clarified changes in state instead of adding
                visual noise.
              </p>
              <p>
                In parallel, we worked with the growth team to define success
                metrics and ensure clean instrumentation for post-launch
                measurement and iteration.
              </p>
            </article>
          </div>
        </section>

        {/* DEVICE PREVIEW */}
        <section className="section" aria-label="Responsive views">
          <div className="container">
            <div className="device-row">
              <div className="device-card device-card-primary"></div>
              <div className="device-card"></div>
              <div className="device-card"></div>
            </div>
          </div>
        </section>

        {/* QUOTE */}
        <section className="section section-alt" aria-label="Client quote">
          <div className="container">
            <blockquote className="case-quote">
              <p>
                &ldquo;The team at Lumina Studio didn&apos;t just refresh our UI — they
                helped us rethink how customers experience our data. Adoption and
                engagement have both taken a noticeable step up.&rdquo;
              </p>
              <footer>VP Product, FinTech client</footer>
            </blockquote>
          </div>
        </section>

        {/* NEXT PROJECT */}
        <section className="section case-next" aria-label="Next project teaser">
          <div className="container">
            <div className="case-next-inner">
              <p className="eyebrow">Next project</p>
              <h2>Lumina Eco — Sustainable commerce</h2>
              <p>
                A brand and product refresh for a climate-focused marketplace,
                designed to make sustainable choices feel effortless.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer context="work" />
    </>
  );
}
