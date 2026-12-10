import { BrandMark } from "@/components/BrandMark";
import { Icon, IconSprite } from "@/components/Icon";
import { LanguageDemo } from "@/components/LanguageDemo";
import { SignupForm } from "@/components/SignupForm";
import { SmoothScroll } from "@/components/SmoothScroll";
import { marqueeLanguages, starterFeatures, translatedSurfaces, week } from "@/lib/content";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Versalo",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: "Translate your Shopify store into 30 languages in one click.",
  offers: { "@type": "Offer", name: "Starter", price: "19.00", priceCurrency: "USD" },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // Static constant, and "<" is escaped so the JSON can never close the tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <IconSprite />
      <SmoothScroll />

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <nav className="nav container" aria-label="Main">
          <a className="brand" href="#top" aria-label="Versalo home">
            <BrandMark gradient />
            <span>Versalo</span>
          </a>
          <ul className="nav-links">
            <li><a href="#benefits">Benefits</a></li>
            <li><a href="#week">How it works</a></li>
            <li><a href="#pricing">Pricing</a></li>
          </ul>
          <a className="btn btn-primary btn-sm" href="#signup">
            Get started
          </a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="pill">
                <Icon name="storefront" />
                Built for Shopify stores
              </p>
              <h1>
                Sell in <span className="mark">30 languages</span> by Friday
              </h1>
              <p className="lead">
                Versalo translates your whole Shopify store, from product pages to checkout, in one click. No agencies,
                no spreadsheets.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#signup">
                  Get started
                  <Icon name="arrow-right" />
                </a>
                <a className="btn btn-ghost" href="#pricing">
                  See pricing
                </a>
              </div>
            </div>

            <LanguageDemo />
          </div>
        </section>

        <section className="languages" aria-labelledby="languages-title">
          <div className="container languages-head">
            <h2 id="languages-title">30 languages, ready the moment you install</h2>
          </div>
          <div className="marquee">
            <ul className="marquee-track">
              {marqueeLanguages.map((item) => (
                <li key={item.lang} lang={item.lang}>
                  {item.name}
                </li>
              ))}
            </ul>
            <ul className="marquee-track" aria-hidden="true">
              {marqueeLanguages.map((item) => (
                <li key={item.lang}>{item.name}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section" id="benefits" aria-labelledby="benefits-title">
          <div className="container">
            <h2 className="section-title" id="benefits-title">
              Everything your shoppers read, in their language
            </h2>
            <div className="bento">
              <article className="tile tile-feature">
                <div className="tile-body">
                  <span className="tile-icon">
                    <Icon name="lightning" />
                  </span>
                  <h3>One click translates the whole store</h3>
                  <p>
                    Versalo reads every product, collection, page, menu and checkout string, then publishes all 30
                    languages at once. New products are translated as soon as you add them.
                  </p>
                </div>
                <ul className="tile-tags" aria-label="What gets translated">
                  {translatedSurfaces.map((surface) => (
                    <li key={surface}>{surface}</li>
                  ))}
                </ul>
              </article>

              <article className="tile tile-plain">
                <span className="tile-icon">
                  <Icon name="magnifying-glass" />
                </span>
                <h3>Show up in local search</h3>
                <p>
                  Each language gets its own URL, translated meta tags and hreflang links, so Google can rank your store
                  in Madrid, Munich and Tokyo.
                </p>
              </article>

              <article className="tile tile-tint">
                <span className="tile-icon">
                  <Icon name="pen-nib" />
                </span>
                <h3>Your brand voice, kept</h3>
                <p>
                  Lock product names and brand terms in a glossary, then edit any line inline. Your words stay yours in
                  every language.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-week" id="week" aria-labelledby="week-title">
          <div className="container">
            <h2 className="section-title" id="week-title">
              Install on Monday. Sell abroad by Friday.
            </h2>
            <ol className="week">
              {week.map((item, index) => (
                <li key={item.day} className={index === week.length - 1 ? "day day-goal" : "day"}>
                  <span className="day-name">{item.day}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section section-pricing" id="pricing" aria-labelledby="pricing-title">
          <div className="container">
            <h2 className="section-title" id="pricing-title">
              One simple plan to start
            </h2>
            <div className="pricing-grid">
              <article className="price-card" aria-label="Starter plan">
                <h3 className="price-plan">Starter</h3>
                <p className="price-amount">
                  <span className="amount">$19</span>
                  <span className="per">/month</span>
                </p>
                <p className="price-note">For stores taking their first steps abroad.</p>
                <ul className="price-features">
                  {starterFeatures.map((feature) => (
                    <li key={feature}>
                      <Icon name="check" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <p className="price-foot">Billed monthly. Cancel anytime.</p>
              </article>

              <SignupForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="brand" href="#top" aria-label="Versalo, back to top">
            <BrandMark />
            <span>Versalo</span>
          </a>
          <p>&copy; 2026 Versalo. A fictional product, built as a landing page demo.</p>
        </div>
      </footer>
    </>
  );
}
