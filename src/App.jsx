import React, { useEffect, useMemo, useState } from "react";
import {
  BrowserRouter,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";
import Logo from "./components/Logo";
import ProductCard from "./components/ProductCard";
import AdminLogin from "./components/AdminLogin";
import AdminPanel from "./components/AdminPanel";
import ProductForm from "./components/ProductForm";
import { money } from "./utils/formatters";
import { seedOrders, readStore, initialProducts } from "./data/storeData";
import { supabase } from "./supabaseClient";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  CreditCard,
  Grid2X2,
  Headphones,
  Heart,
  LayoutDashboard,
  List,
  LogOut,
  Menu,
  Minus,
  Moon,
  Package,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Star,
  Sun,
  Tag,
  Truck,
  Users,
  Wallet,
  X,
  Pencil,
  Trash2,
  Eye,
} from "lucide-react";

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

function AppRoutes() {
  const location = useLocation();
  const navigate = useNavigate();
  const path = location.pathname.replace(/\/$/, "") || "/";
  const isAdminPath = path === "/admin" || path.startsWith("/admin/");
  const adminRoute = path.split("/")[2] || "login";
  const routeToTab = {
    dashboard: "Dashboard",
    products: "Products",
    orders: "Orders",
    analytics: "Analytics",
    settings: "Settings",
  };
  const activeAdminTab = routeToTab[adminRoute] || "Dashboard";
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState(() =>
    readStore("techhub_orders", seedOrders),
  );
  const [cart, setCart] = useState(() => readStore("techhub_cart", []));
  const [wishlist, setWishlist] = useState([]);
  const [adminAuthenticated, setAdminAuthenticated] = useState(false);
  const [adminLoginError, setAdminLoginError] = useState("");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("popular");
  const [cartOpen, setCartOpen] = useState(false);
  const [productModal, setProductModal] = useState(null);
  const [dark, setDark] = useState(() => readStore("techhub_dark", false));
  const [mobileNav, setMobileNav] = useState(false);
  const [notice, setNotice] = useState("");
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [settings, setSettings] = useState(() =>
    readStore("techhub_settings", {
      storeName: "GadgetHub",
      email: "hello@gadgethub.ng",
      phone: "+234 800 000 0000",
      delivery: 5000,
    }),
  );
  useEffect(
    () => localStorage.setItem("techhub_orders", JSON.stringify(orders)),
    [orders],
  );
  useEffect(
    () => localStorage.setItem("techhub_cart", JSON.stringify(cart)),
    [cart],
  );
  useEffect(
    () => localStorage.setItem("techhub_dark", JSON.stringify(dark)),
    [dark],
  );
  useEffect(
    () => localStorage.setItem("techhub_settings", JSON.stringify(settings)),
    [settings],
  );
  async function loadProducts() {
    try {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("id", { ascending: false });
      if (error) {
        console.error("Supabase product load failed:", error);
        setProducts(initialProducts);
        setNotice(
          "Could not connect to the store database. Showing local products.",
        );
        return;
      }
      setProducts(data?.length ? data : initialProducts);
    } catch (error) {
      console.error("Supabase request could not be completed:", error);
      setProducts(initialProducts);
      setNotice(
        "Could not connect to the store database. Showing local products.",
      );
    }
  }
  useEffect(() => {
    loadProducts();
  }, []);
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setAdminAuthenticated(Boolean(data.session));
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setAdminAuthenticated(Boolean(session));
    });
    return () => sub.subscription.unsubscribe();
  }, []);
  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(""), 2600);
    return () => clearTimeout(t);
  }, [notice]);
  const categories = [
    "All",
    "iPhones",
    "Samsung Phones",
    "Laptops",
    "Accessories",
    "Tablets",
  ];
  const filtered = useMemo(() => {
    let p = products.filter(
      (x) =>
        (category === "All" || x.category === category) &&
        `${x.name} ${x.brand} ${x.category}`
          .toLowerCase()
          .includes(query.toLowerCase()),
    );
    if (sort === "price-low") p.sort((a, b) => a.price - b.price);
    if (sort === "price-high") p.sort((a, b) => b.price - a.price);
    if (sort === "newest") p.sort((a, b) => b.id - a.id);
    return p;
  }, [products, category, query, sort]);
  const cartCount = cart.reduce((n, x) => n + x.qty, 0),
    cartTotal = cart.reduce((n, x) => n + x.price * x.qty, 0),
    checkoutTotal = cartTotal + Number(settings.delivery || 0);
  const totalRevenue = orders
    .filter((o) => o.status === "Delivered")
    .reduce((n, o) => n + o.total, 0);
  const lowStock = products.filter((p) => p.stock > 0 && p.stock <= 5).length;
  function addToCart(p) {
    if (!p || p.stock <= 0) {
      setNotice("This product is currently out of stock");
      return;
    }
    setCart((old) => {
      const found = old.find((x) => x.id === p.id);
      if (found)
        return old.map((x) =>
          x.id === p.id ? { ...x, qty: Math.min(x.qty + 1, p.stock) } : x,
        );
      return [...old, { ...p, qty: 1 }];
    });
    setNotice(`${p.name} added to cart`);
  }
  function changeQty(id, delta) {
    setCart((old) =>
      old.flatMap((x) => {
        if (x.id !== id) return [x];
        const stock = products.find((p) => p.id === id)?.stock || 0;
        if (stock <= 0) return [];
        const qty = Math.max(1, Math.min(x.qty + delta, stock));
        if (qty === 0) return [];
        return [{ ...x, qty }];
      }),
    );
  }
  function toggleWish(id) {
    setWishlist((old) =>
      old.includes(id) ? old.filter((x) => x !== id) : [...old, id],
    );
  }
  async function saveProduct(form) {
    const payload = {
      name: form.name,
      category: form.category,
      brand: form.brand,
      price: Number(form.price),
      stock: Number(form.stock),
      rating: Number(form.rating || 4.8),
      reviews: Number(form.reviews || 0),
      image: form.image,
      description: form.description,
      featured: Boolean(form.featured),
    };
    const editing = Boolean(productModal?.id);
    const request = editing
      ? supabase.from("products").update(payload).eq("id", productModal.id)
      : supabase.from("products").insert(payload);
    const { data, error } = await request.select().single();
    if (error) {
      setNotice(`Could not save product: ${error.message}`);
      return;
    }
    setProducts((old) =>
      editing ? old.map((p) => (p.id === data.id ? data : p)) : [data, ...old],
    );
    setProductModal(null);
    setNotice(editing ? "Product updated" : "Product added");
  }
  async function deleteProduct(id) {
    if (!window.confirm("Delete this product?")) return;
    const { data, error } = await supabase
      .from("products")
      .delete()
      .eq("id", id)
      .select();
    if (error || !data?.length) {
      setNotice("Could not delete product. Are you signed in as admin?");
      return;
    }
    setProducts((old) => old.filter((p) => p.id !== id));
    setNotice("Product deleted");
  }
  async function changeStock(id, delta) {
    const current = products.find((p) => p.id === id);
    if (!current) return;
    const stock = Math.max(0, current.stock + delta);
    const { data, error } = await supabase
      .from("products")
      .update({ stock })
      .eq("id", id)
      .select()
      .single();
    if (error) {
      setNotice("Could not update stock. Are you signed in as admin?");
      return;
    }
    setProducts((old) => old.map((p) => (p.id === id ? data : p)));
  }
  function placeOrder(e) {
    e.preventDefault();
    if (!cart.length) {
      setNotice("Your cart is empty");
      setCheckoutOpen(false);
      return;
    }
    const fd = new FormData(e.currentTarget);
    const address = String(fd.get("address") || "").trim();
    if (!address) {
      setNotice("Please enter a delivery address");
      return;
    }
    const deliveryFee = Number(settings.delivery || 0);
    const items = cart.map((x) => ({
      name: x.name,
      qty: x.qty,
      price: x.price,
    }));
    const order = {
      id: `TH-${Math.floor(1000 + Math.random() * 9000)}`,
      customer: "WhatsApp customer",
      email: "",
      phone: "",
      address,
      items,
      total: cartTotal + deliveryFee,
      status: "Pending",
      date: new Date().toISOString().slice(0, 10),
    };
    setOrders((old) => [order, ...old]);
    setProducts((old) =>
      old.map((p) => {
        const bought = cart.find((x) => x.id === p.id);
        return bought ? { ...p, stock: Math.max(0, p.stock - bought.qty) } : p;
      }),
    );

    const itemList = cart
      .map(
        (item, index) =>
          `${index + 1}. ${item.name} x${item.qty} - ${money(item.price * item.qty)}`,
      )
      .join("\n");
    const message = [
      "I would like to place an order:",
      "",
      itemList,
      "",
      `Subtotal: ${money(cartTotal)}`,
      `Delivery: ${money(deliveryFee)}`,
      `Total: ${money(cartTotal + deliveryFee)}`,
      "",
      `Delivery address: ${address}`,
      "Send your account number",
    ].join("\n");

    setCart([]);
    setCheckoutOpen(false);
    setCartOpen(false);
    setNotice(`Order ${order.id} created — redirecting to WhatsApp`);

    const phoneNumber = "08022222222".replace(/\D/g, "");
    const internationalNumber = phoneNumber.startsWith("234")
      ? phoneNumber
      : phoneNumber.startsWith("0")
        ? `234${phoneNumber.slice(1)}`
        : phoneNumber;
    window.open(
      `https://wa.me/${internationalNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  const adminLinks = [
    ["Dashboard", LayoutDashboard],
    ["Products", Package],
    ["Orders", ShoppingBag],
    ["Analytics", BarChart3],
    ["Settings", Settings],
  ];
  async function handleAdminLogin(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const { error } = await supabase.auth.signInWithPassword({
      email: String(fd.get("email") || "").trim(),
      password: String(fd.get("password") || ""),
    });
    if (error) {
      setAdminLoginError("Incorrect email or password. Please try again.");
      return;
    }
    setAdminAuthenticated(true);
    setAdminLoginError("");
    navigate("/admin/dashboard");
  }
  async function handleAdminLogout() {
    await supabase.auth.signOut();
    setAdminAuthenticated(false);
    setAdminLoginError("");
    navigate("/");
  }
  useEffect(() => {
    if (
      isAdminPath &&
      adminAuthenticated &&
      adminRoute !== "login" &&
      !routeToTab[adminRoute]
    )
      navigate("/admin/dashboard", { replace: true });
  }, [isAdminPath, adminAuthenticated, adminRoute, navigate]);
  useEffect(() => {
    if (path === "/shop")
      document
        .getElementById("products")
        ?.scrollIntoView({ behavior: "smooth" });
    // if (path === "/about")
    //   document
    //     .querySelector(".benefits")
    //     ?.scrollIntoView({ behavior: "smooth" });
    // if (path === "/contact")
    //   document
    //     .querySelector(".store-footer")
    //     ?.scrollIntoView({ behavior: "smooth" });
  }, [path]);
  return (
    <div className={dark ? "app dark" : "app"}>
      {!isAdminPath ? (
        <>
          {/* <div className="top-strip">
            <span>
              <Truck size={14} /> Free delivery on orders over ₦100,000
            </span>
            <span>
              Track Order <i /> Support
            </span>
          </div> */}
          <header className="store-header">
            <button
              className="mobile-menu icon-button"
              onClick={() => setMobileNav(!mobileNav)}
            >
              <Menu />
            </button>
            <button className="logo-button" onClick={() => navigate("/")}>
              <Logo />
            </button>
            <nav className={mobileNav ? "main-nav open" : "main-nav"}>
              <button
                className="nav-link selected"
                onClick={() => navigate("/")}
              >
                HOME
              </button>
              <button
                className="nav-link"
                onClick={() => {
                  navigate("/shop");
                  setTimeout(
                    () =>
                      document
                        .getElementById("products")
                        ?.scrollIntoView({ behavior: "smooth" }),
                    0,
                  );
                }}
              >
                SHOP
              </button>
              {/* <button className="nav-link" onClick={() => navigate("/about")}>
                About
              </button>
              <button className="nav-link" onClick={() => navigate("/contact")}>
                Contact
              </button> */}
            </nav>
            <div className="header-actions">
              <label className="search-box">
                <Search size={17} />
                <input
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    document
                      .getElementById("products")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  placeholder="Search products..."
                />
              </label>
              {/* <button
                className="icon-button"
                onClick={() =>
                  setNotice(
                    "Customer accounts can be connected to your backend later.",
                  )
                }
                aria-label="Account"
              >
                <Users size={20} />
              </button> */}
              <button
                className="icon-button cart-trigger"
                onClick={() => setCartOpen(true)}
                aria-label="Open cart"
              >
                <ShoppingCart size={21} />
                {cartCount > 0 && (
                  <span className="cart-badge">{cartCount}</span>
                )}
              </button>
              <button
                className="icon-button"
                onClick={() => setDark(!dark)}
                aria-label="Toggle theme"
              >
                {dark ? <Sun size={19} /> : <Moon size={19} />}
              </button>
            </div>
          </header>
          <main className="store-main">
            <section className="hero">
              <div className="hero-copy">
                <span className="eyebrow">
                  <Sparkles size={13} /> Latest tech. Best prices.
                </span>
                <h1>
                  Upgrade Your
                  <br />
                  <em>Tech</em> Game.
                </h1>
                <p>
                  Get the latest iPhones, Samsung laptops and more — at
                  unbeatable prices.
                </p>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    navigate("/shop");
                    document
                      .getElementById("products")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Shop Now <ArrowRight size={16} />
                </button>
              </div>
              <div className="hero-art">
                <img
                  src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700&q=90"
                  alt="Premium smartphone"
                />
                <div className="hero-orbit" />
                <div className="hero-note">
                  <b>New arrivals</b>
                  <span>Explore the latest devices</span>
                </div>
              </div>
            </section>
            <section className="benefits">
              <div>
                <Truck />
                <span>
                  <b>Fast & Reliable Delivery</b>
                  <small>Get your order quickly</small>
                </span>
              </div>
              <div>
                <ShieldCheck />
                <span>
                  <b>Secure Payments</b>
                  <small>Shop with confidence</small>
                </span>
              </div>
              <div>
                <Headphones />
                <span>
                  <b>Customer Support</b>
                  <small>We're here to help</small>
                </span>
              </div>
              <div>
                <Check />
                <span>
                  <b>Genuine Products</b>
                  <small>100% authentic</small>
                </span>
              </div>
            </section>
            <section className="products-section" id="products">
              <div className="section-heading">
                <div>
                  <span className="eyebrow blue">THE COLLECTION</span>
                  <h2>{query ? "Search results" : "Explore our products"}</h2>
                  <p>Find the right tech for the way you live and work.</p>
                </div>
                <button
                  className="text-link"
                  onClick={() => {
                    setCategory("All");
                    setQuery("");
                    setNotice("Showing all products");
                  }}
                >
                  View all products <ArrowRight size={16} />
                </button>
              </div>
              <div className="shop-toolbar">
                <div className="category-pills">
                  {categories.map((c) => (
                    <button
                      key={c}
                      className={
                        category === c
                          ? "category-pill active"
                          : "category-pill"
                      }
                      onClick={() => setCategory(c)}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <label className="sort-select">
                  <SlidersHorizontal size={15} />
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                  >
                    <option value="popular">Most popular</option>
                    <option value="price-low">Price: low to high</option>
                    <option value="price-high">Price: high to low</option>
                    <option value="newest">Newest</option>
                  </select>
                  <ChevronDown size={14} />
                </label>
              </div>
              <div className="product-grid">
                {filtered.length ? (
                  filtered.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      onAdd={addToCart}
                      onWish={toggleWish}
                      wished={wishlist.includes(p.id)}
                    />
                  ))
                ) : (
                  <div className="empty-state">
                    No products found. Try another search or category.
                  </div>
                )}
              </div>
            </section>
            {/* <section className="newsletter">
              <div>
                <span className="newsletter-icon">
                  <Sparkles />
                </span>
                <div>
                  <h2>Stay in the loop.</h2>
                  <p>Get product drops, offers and tech updates.</p>
                </div>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setNotice("Thanks for subscribing!");
                }}
              >
                <input
                  type="email"
                  placeholder="Enter your email address"
                  required
                />
                <button className="btn btn-primary">
                  Subscribe <ArrowRight size={15} />
                </button>
              </form>
            </section> */}
          </main>
          <footer className="store-footer">
            <Logo small />
            <span>© 2026 GadgetHub. All rights reserved.</span>
            <div>
              <button onClick={() => setNotice("Instagram: @gadgethub")}>
                Instagram
              </button>
              <button onClick={() => setNotice("Contact: hello@gadgethub.ng")}>
                Contact
              </button>
            </div>
          </footer>
          {cartOpen && (
            <div
              className="overlay"
              onMouseDown={(e) => {
                if (e.target === e.currentTarget) setCartOpen(false);
              }}
            >
              <aside className="cart-drawer">
                <div className="drawer-head">
                  <div>
                    <span className="eyebrow blue">YOUR BAG</span>
                    <h2>
                      Shopping cart <span>({cartCount})</span>
                    </h2>
                  </div>
                  <button
                    className="icon-button"
                    onClick={() => setCartOpen(false)}
                  >
                    <X />
                  </button>
                </div>
                {cart.length === 0 ? (
                  <div className="empty-cart">
                    <ShoppingBag size={42} />
                    <h3>Your cart is empty</h3>
                    <p>Looks like you haven't added anything yet.</p>
                    <button
                      className="btn btn-primary"
                      onClick={() => setCartOpen(false)}
                    >
                      Continue shopping
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="cart-items">
                      {cart.map((item) => (
                        <div className="cart-item" key={item.id}>
                          <img src={item.image} alt="" />
                          <div className="cart-item-info">
                            <b>{item.name}</b>
                            <strong>{money(item.price)}</strong>
                            <div className="qty-control">
                              <button onClick={() => changeQty(item.id, -1)}>
                                <Minus size={13} />
                              </button>
                              <span>{item.qty}</span>
                              <button onClick={() => changeQty(item.id, 1)}>
                                <Plus size={13} />
                              </button>
                            </div>
                          </div>
                          <button
                            className="remove-button"
                            onClick={() =>
                              setCart((old) =>
                                old.filter((x) => x.id !== item.id),
                              )
                            }
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="cart-summary">
                      <div>
                        <span>Subtotal</span>
                        <b>{money(cartTotal)}</b>
                      </div>
                      <div>
                        <span>Delivery</span>
                        <b>{money(settings.delivery)}</b>
                      </div>
                      <div className="cart-grand">
                        <span>Total</span>
                        <b>{money(checkoutTotal)}</b>
                      </div>
                      <button
                        className="btn btn-primary full"
                        onClick={() => setCheckoutOpen(true)}
                      >
                        Proceed to checkout <ArrowRight size={16} />
                      </button>
                    </div>
                  </>
                )}
              </aside>
            </div>
          )}
          {checkoutOpen && (
            <div className="overlay">
              <form className="modal checkout-modal" onSubmit={placeOrder}>
                <div className="modal-head">
                  <div>
                    <span className="eyebrow blue">ALMOST THERE</span>
                    <h2>Checkout</h2>
                  </div>
                  <button
                    type="button"
                    className="icon-button"
                    onClick={() => setCheckoutOpen(false)}
                  >
                    <X />
                  </button>
                </div>
                <p className="muted">
                  Enter your delivery details to place this demo order.
                </p>
                {/* <label>
                  Full name
                  <input name="name" required placeholder="Your full name" />
                </label>
                <label>
                  Email address
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                  />
                </label>
                <label>
                  Phone number
                  <input name="phone" required placeholder="080..." />
                </label> */}
                <label>
                  Delivery address
                  <textarea
                    name="address"
                    required
                    placeholder="Street, city, state"
                    rows="3"
                  />
                </label>
                <div className="checkout-total">
                  <span>Order total</span>
                  <b>{money(checkoutTotal)}</b>
                </div>
                <button className="btn btn-primary full">
                  Checkout On Whatsapp <ArrowRight size={16} />
                </button>
                {/* <small className="muted">
                  Demo checkout only. Connect a payment provider before
                  accepting real payments.
                </small> */}
              </form>
            </div>
          )}
        </>
      ) : !adminAuthenticated || adminRoute === "login" ? (
        <AdminLogin
          onSubmit={handleAdminLogin}
          error={adminLoginError}
          onBack={() => navigate("/")}
        />
      ) : (
        <AdminPanel
          products={products}
          orders={orders}
          setOrders={setOrders}
          onStockChange={changeStock}
          totalRevenue={totalRevenue}
          lowStock={lowStock}
          settings={settings}
          setSettings={setSettings}
          onBack={() => navigate("/")}
          onLogout={handleAdminLogout}
          active={activeAdminTab}
          onNavigate={(tab) => navigate("/admin/" + tab.toLowerCase())}
          onAdd={() => setProductModal({})}
          onEdit={(p) => setProductModal(p)}
          onDelete={deleteProduct}
        />
      )}
      {productModal && (
        <ProductForm
          product={productModal.id ? productModal : null}
          onClose={() => setProductModal(null)}
          onSave={saveProduct}
        />
      )}
      {notice && (
        <div className="toast">
          <Check size={16} />
          {notice}
        </div>
      )}
    </div>
  );
}
