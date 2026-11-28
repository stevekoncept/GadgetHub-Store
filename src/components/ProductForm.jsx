import React, { useState } from "react";
import { Check, X } from "lucide-react";

export default function ProductForm({ product, onClose, onSave }) {
  const [form, setForm] = useState(
    product || {
      name: "",
      category: "iPhones",
      brand: "Apple",
      price: "",
      stock: "",
      rating: 4.8,
      reviews: 0,
      image: "",
      description: "",
      featured: false,
    },
  );
  const update = (k, v) => setForm((old) => ({ ...old, [k]: v }));
  return (
    <div className="overlay">
      <form
        className="modal product-modal"
        onSubmit={(e) => {
          e.preventDefault();
          onSave(form);
        }}
      >
        <div className="modal-head">
          <div>
            <span className="eyebrow blue">INVENTORY</span>
            <h2>{product ? "Edit product" : "Add a product"}</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose}>
            <X />
          </button>
        </div>
        <div className="form-grid">
          <label className="span-two">
            Product name
            <input
              required
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              placeholder="e.g. iPhone 16 Pro"
            />
          </label>
          <label>
            Category
            <select
              value={form.category}
              onChange={(e) => update("category", e.target.value)}
            >
              {[
                "iPhones",
                "Samsung Phones",
                "Laptops",
                "Accessories",
                "Tablets",
              ].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label>
            Brand
            <select
              value={form.brand}
              onChange={(e) => update("brand", e.target.value)}
            >
              {["Apple", "Samsung", "HP", "Dell", "Other"].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label>
            Price (₦)
            <input
              type="number"
              min="0"
              required
              value={form.price}
              onChange={(e) => update("price", e.target.value)}
              placeholder="750000"
            />
          </label>
          <label>
            Stock quantity
            <input
              type="number"
              min="0"
              required
              value={form.stock}
              onChange={(e) => update("stock", e.target.value)}
              placeholder="10"
            />
          </label>
          <label className="span-two">
            Image URL
            <input
              value={form.image}
              onChange={(e) => update("image", e.target.value)}
              placeholder="https://..."
            />
          </label>
          <label className="span-two">
            Description
            <textarea
              rows="3"
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              placeholder="Short product description"
            />
          </label>
          <label className="checkbox-label span-two">
            <input
              type="checkbox"
              checked={!!form.featured}
              onChange={(e) => update("featured", e.target.checked)}
            />{" "}
            Feature this product on the storefront
          </label>
        </div>
        <div className="modal-actions">
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary">
            <Check size={16} />
            {product ? "Save changes" : "Add product"}
          </button>
        </div>
      </form>
    </div>
  );
}
