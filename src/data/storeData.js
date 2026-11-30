export const initialProducts = [
  {
    id: 1,
    name: "iPhone 16 Pro",
    category: "iPhones",
    brand: "Apple",
    price: 1450000,
    stock: 12,
    rating: 4.9,
    reviews: 120,
    image:
      "https://images.unsplash.com/photo-1730037028064-2e5ec3dc7bb0?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    description:
      "A powerful iPhone with a brilliant display and pro camera system.",
    featured: true,
  },
  {
    id: 2,
    name: "Samsung Galaxy Book4",
    category: "Laptops",
    brand: "Samsung",
    price: 850000,
    stock: 8,
    rating: 4.7,
    reviews: 89,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700&q=85",
    description:
      "A lightweight laptop for work, school and everyday productivity.",
    featured: true,
  },
  {
    id: 3,
    name: "AirPods Pro (2nd Gen)",
    category: "Accessories",
    brand: "Apple",
    price: 520000,
    stock: 18,
    rating: 4.8,
    reviews: 210,
    image:
      "https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=700&q=85",
    description: "Immersive audio with active noise cancellation.",
    featured: true,
  },
  {
    id: 4,
    name: "Samsung Galaxy S25",
    category: "Samsung Phones",
    brand: "Samsung",
    price: 950000,
    stock: 6,
    rating: 4.8,
    reviews: 101,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700&q=85",
    description:
      "A sleek smartphone built for speed, photos and entertainment.",
    featured: true,
  },
  {
    id: 5,
    name: "Galaxy Watch7",
    category: "Accessories",
    brand: "Samsung",
    price: 380000,
    stock: 4,
    rating: 4.6,
    reviews: 75,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=85",
    description: "Track your day and stay connected from your wrist.",
    featured: false,
  },
  {
    id: 6,
    name: "iPad Air (M3)",
    category: "Tablets",
    brand: "Apple",
    price: 900000,
    stock: 9,
    rating: 4.8,
    reviews: 62,
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=700&q=85",
    description: "A versatile tablet for creativity, study and entertainment.",
    featured: false,
  },
  {
    id: 7,
    name: "HP Pavilion 15",
    category: "Laptops",
    brand: "HP",
    price: 680000,
    stock: 3,
    rating: 4.6,
    reviews: 47,
    image:
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=700&q=85",
    description: "Reliable everyday performance in a clean, portable design.",
    featured: false,
  },
  {
    id: 8,
    name: "Dell Inspiron 15",
    category: "Laptops",
    brand: "Dell",
    price: 620000,
    stock: 7,
    rating: 4.5,
    reviews: 39,
    image:
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=700&q=85",
    description: "A dependable laptop for everyday tasks and productivity.",
    featured: false,
  },
  {
    id: 9,
    name: "iPhone 15",
    category: "iPhones",
    brand: "Apple",
    price: 890000,
    stock: 5,
    rating: 4.7,
    reviews: 94,
    image:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=700&q=85",
    description: "Beautiful design, great cameras and smooth performance.",
    featured: false,
  },
  {
    id: 10,
    name: "Samsung Galaxy Buds",
    category: "Accessories",
    brand: "Samsung",
    price: 210000,
    stock: 14,
    rating: 4.5,
    reviews: 54,
    image:
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=700&q=85",
    description: "Compact wireless earbuds with rich, balanced sound.",
    featured: false,
  },
];
export const seedOrders = [
  {
    id: "TH-1042",
    customer: "John Doe",
    email: "john@example.com",
    items: [{ name: "iPhone 16 Pro", qty: 1, price: 1450000 }],
    total: 1450000,
    status: "Delivered",
    date: "2026-11-20",
  },
  {
    id: "TH-1041",
    customer: "Ada Smith",
    email: "ada@example.com",
    items: [{ name: "Samsung Galaxy Book4", qty: 1, price: 850000 }],
    total: 850000,
    status: "Processing",
    date: "2026-11-19",
  },
  {
    id: "TH-1040",
    customer: "Chinedu Okafor",
    email: "chinedu@example.com",
    items: [{ name: "AirPods Pro (2nd Gen)", qty: 1, price: 520000 }],
    total: 520000,
    status: "Pending",
    date: "2026-11-18",
  },
  {
    id: "TH-1039",
    customer: "Fatima Bello",
    email: "fatima@example.com",
    items: [{ name: "Galaxy Watch7", qty: 1, price: 380000 }],
    total: 380000,
    status: "Shipped",
    date: "2026-11-17",
  },
];

export const readStore = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    if (!value) return fallback;
    const parsed = JSON.parse(value);
    if (Array.isArray(fallback))
      return Array.isArray(parsed) ? parsed : fallback;
    if (typeof fallback === "object" && fallback !== null)
      return parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? { ...fallback, ...parsed }
        : fallback;
    if (typeof fallback === "boolean")
      return typeof parsed === "boolean" ? parsed : fallback;
    return parsed;
  } catch {
    return fallback;
  }
};
