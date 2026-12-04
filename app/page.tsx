import Link from "next/link";
import { ProductCard } from "./components/ProductCard";
import { SiteHeader } from "./components/SiteHeader";
import { products } from "./data/products";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section aria-labelledby="hero-title" className="hero page-wrap">
          <div className="hero__copy">
            <p className="eyebrow"><span /> A SMALL COLLECTION · NO. 01</p>
            <h1 id="hero-title">
              Everyday essentials,
              <br />
              <em>made a little more special.</em>
            </h1>
            <p className="hero__description">
              Useful things, thoughtful details, and a little more joy in the
              everyday. Meet the pieces we keep reaching for.
            </p>
            <a className="text-link" href="#collection">
              Explore the collection <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div aria-hidden="true" className="hero__stamp">
            <span>GOOD THINGS</span>
            <span>FOR EVERY DAY</span>
            <span className="hero__stamp-mark">S.</span>
          </div>
          <div aria-hidden="true" className="hero__footnote">
            <span>MADE TO BE USED</span>
            <span>KEPT FOR A LONG TIME</span>
          </div>
        </section>

        <section aria-labelledby="collection-title" className="collection page-wrap" id="collection">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE FIRST EDITION</p>
              <h2 id="collection-title">Objects with a point of view.</h2>
            </div>
            <p className="section-heading__count">0{products.length} PIECES, CHOSEN WELL</p>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section aria-labelledby="story-title" className="story page-wrap" id="story">
          <span aria-hidden="true" className="story__asterisk">✳</span>
          <div>
            <p className="eyebrow">A NOTE FROM SHIPYARD</p>
            <h2 id="story-title">Less, but more considered.</h2>
          </div>
          <p>
            We believe the things we live with should earn their place: made
            with care, a pleasure to use, and ready for the everyday.
          </p>
        </section>
      </main>
      <footer className="site-footer page-wrap">
        <Link aria-label="Shipyard home" className="brand brand--footer" href="/">
          <span aria-hidden="true" className="brand__mark"><span /><span /><span /><span /></span>
          <span>shipyard</span>
        </Link>
        <span>SMALL THINGS. GOOD DAYS.</span>
        <span>© 2026 SHIPYARD</span>
      </footer>
    </>
  );
}
