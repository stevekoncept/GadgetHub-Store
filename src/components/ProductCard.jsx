import React from "react";
import { Heart, Star, ShoppingCart } from "lucide-react";
import { money } from "../utils/formatters";

export default function ProductCard({ product, onAdd, onWish, wished }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <span className={`stock-pill ${product.stock === 0 ? "out" : ""}`}>
          {product.stock > 0 ? "In stock" : "Sold out"}
        </span>
        <button
          className={`icon-button wish ${wished ? "active" : ""}`}
          onClick={() => onWish(product.id)}
          aria-label="Add to wishlist"
        >
          <Heart size={17} fill={wished ? "currentColor" : "none"} />
        </button>
        <img
          src={product.image}
          alt={product.name}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src =
              "https://placehold.co/600x500/f1f4ff/1c2a45?text=GadgetHub+Gadget";
          }}
        />
      </div>
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <h3>{product.name}</h3>
        <div className="product-price">{money(product.price)}</div>
        <div className="rating">
          <Star size={14} fill="currentColor" /> <b>{product.rating}</b>
          <span>({product.reviews} reviews)</span>
        </div>
        <button
          className="btn btn-primary add-button"
          disabled={product.stock === 0}
          onClick={() => onAdd(product)}
        >
          <ShoppingCart size={16} />
          {product.stock === 0 ? "Out of stock" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}
