import Link from "next/link";
import { SiteHeader } from "./components/SiteHeader";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="not-found page-wrap">
        <p className="eyebrow"><span /> PAGE NOT FOUND · 404</p>
        <h1>This one drifted<br /><em>out of the collection.</em></h1>
        <p>We couldn’t find that product. There are still plenty of good things to discover.</p>
        <Link className="button-link" href="/#collection">
          Back to the collection <span aria-hidden="true">↗</span>
        </Link>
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
