import Link from "next/link";
import type { CSSProperties } from "react";
import type { Product } from "../data/products";
import { ProductArtwork } from "./ProductArtwork";

type ProductCardProps = {
  product: Product;
};

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function ProductCard({ product }: ProductCardProps) {
  const artStyle = {
    "--art-bg": product.palette.background,
    "--art-object": product.palette.object,
    "--art-detail": product.palette.detail,
    "--art-shadow": product.palette.shadow,
  } as CSSProperties;

  return (
    <Link
      aria-label={`${product.name}, ${priceFormatter.format(product.price)} — view details`}
      className="product-card"
      href={`/products/${product.id}`}
    >
      <div className="product-art" style={artStyle}>
        <span className="product-art__category">{product.category}</span>
        <ProductArtwork artwork={product.artwork} />
        <span aria-hidden="true" className="product-art__arrow">
          ↗
        </span>
      </div>
      <div className="product-card__details">
        <div>
          <h3>{product.name}</h3>
          <p>{product.tagline}</p>
        </div>
        <span className="product-card__price">{priceFormatter.format(product.price)}</span>
      </div>
    </Link>
  );
}
