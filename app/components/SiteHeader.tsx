import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link aria-label="Shipyard home" className="brand" href="/">
        <span aria-hidden="true" className="brand__mark">
          <span />
          <span />
          <span />
          <span />
        </span>
        <span>shipyard</span>
      </Link>

      <nav aria-label="Main navigation" className="main-nav">
        <Link href="/#collection">Collection</Link>
        <Link href="/#story">Our point of view</Link>
      </nav>

      <Link className="header-note" href="/#collection">
        GOOD THINGS, WELL MADE <span aria-hidden="true">↗</span>
      </Link>
    </header>
  );
}
