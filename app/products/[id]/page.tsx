import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductArtwork } from "../../components/ProductArtwork";
import { ProductCard } from "../../components/ProductCard";
import { SiteHeader } from "../../components/SiteHeader";
import { getProduct, products } from "../../data/products";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return { title: "Product not found | Shipyard" };
  }

  return {
    title: `${product.name} | Shipyard`,
    description: product.tagline,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  const artStyle = {
    "--art-bg": product.palette.background,
    "--art-object": product.palette.object,
    "--art-detail": product.palette.detail,
    "--art-shadow": product.palette.shadow,
  } as CSSProperties;

  const relatedProducts = products.filter((item) => item.id !== product.id).slice(0, 3);

  return (
    <>
      <SiteHeader />
      <main className="page-wrap detail-page">
        <nav aria-label="Breadcrumb" className="breadcrumbs">
          <Link href="/#collection">Collection</Link>
          <span aria-hidden="true">/</span>
          <span>{product.name}</span>
        </nav>

        <section aria-labelledby="product-title" className="product-detail">
          <div className="product-detail__art product-art" style={artStyle}>
            <span className="product-art__category">{product.category}</span>
            <ProductArtwork artwork={product.artwork} />
            <span aria-hidden="true" className="product-detail__art-note">SHIPYARD / 001</span>
          </div>

          <div className="product-detail__copy">
            <p className="eyebrow"><span /> {product.category.toUpperCase()} · SHIPYARD EDITION</p>
            <h1 id="product-title">{product.name}</h1>
            <p className="product-detail__tagline">{product.tagline}</p>
            <p className="product-detail__price">{priceFormatter.format(product.price)}</p>
            <p className="product-detail__description">{product.description}</p>

            <dl className="product-specs">
              <div>
                <dt>Material</dt>
                <dd>{product.material}</dd>
              </div>
              <div>
                <dt>Finish</dt>
                <dd>{product.finish}</dd>
              </div>
            </dl>

            <Link className="button-link" href="/#collection">
              Back to the collection <span aria-hidden="true">↗</span>
            </Link>
            <p className="product-detail__small-note">Thoughtful things, sent with care.</p>
          </div>
        </section>

        <section aria-labelledby="related-title" className="related-products">
          <div className="section-heading section-heading--compact">
            <div>
              <p className="eyebrow">A FEW MORE GOOD THINGS</p>
              <h2 id="related-title">Keep looking around.</h2>
            </div>
            <Link className="text-link" href="/#collection">See everything <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="product-grid product-grid--related">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct.id} product={relatedProduct} />
            ))}
          </div>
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
