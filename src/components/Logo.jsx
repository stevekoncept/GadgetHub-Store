import React from "react";
import { ShoppingBag } from "lucide-react";

export default function Logo({ small = false }) {
  return (
    <div className="brand">
      <span className="brand-mark">
        <ShoppingBag size={small ? 19 : 23} />
      </span>
      <span>GagdetHub</span>
    </div>
  );
}
