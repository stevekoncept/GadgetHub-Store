import React, { useState } from "react";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Check,
  Eye,
  LayoutDashboard,
  LogOut,
  Minus,
  Package,
  Pencil,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Trash2,
  Wallet,
} from "lucide-react";
import Logo from "./Logo";
import Status from "./Status";
import { money } from "../utils/formatters";

export default function Admin({
  products,
  orders,
  setOrders,
  setProducts,
  totalRevenue,
  lowStock,
  settings,
  setSettings,
  onBack,
  onLogout,
  active,
  onNavigate,
  onAdd,
  onEdit,
  onDelete,
}) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );
  const filteredOrders = orders.filter(
    (o) =>
      (statusFilter === "All" || o.status === statusFilter) &&
      `${o.id} ${o.customer}`.toLowerCase().includes(search.toLowerCase()),
  );
  const statCards = [
    {
      label: "Total products",
      value: products.length,
      sub: "Products in your store",
      icon: Package,
      color: "blue",
    },
    {
      label: "Total orders",
      value: orders.length,
      sub: "All customer orders",
      icon: ShoppingCart,
      color: "purple",
    },
    {
      label: "Delivered sales",
      value: money(totalRevenue),
      sub: "Revenue from delivered orders",
      icon: Wallet,
      color: "green",
    },
    {
      label: "Low stock",
      value: lowStock,
      sub: "5 units or less remaining",
      icon: Activity,
      color: "orange",
    },
  ];
  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <button className="admin-brand" onClick={onBack}>
          <Logo />
          <span>ADMIN PANEL</span>
        </button>
        <div className="sidebar-label">WORKSPACE</div>
        <nav>
          {[
            ["Dashboard", LayoutDashboard],
            ["Products", Package],
            ["Orders", ShoppingBag],
            ["Analytics", BarChart3],
            ["Settings", Settings],
          ].map(([label, Icon]) => (
            <button
              key={label}
              className={active === label ? "side-link active" : "side-link"}
              onClick={() => {
                onNavigate(label);
                setSearch("");
              }}
            >
              <Icon size={18} />
              {label}
              {label === "Orders" && orders.length > 0 && (
                <span className="side-count">{orders.length}</span>
              )}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="admin-profile">
            <div className="avatar">A</div>
            <div>
              <b>Store Admin</b>
              <small>Administrator</small>
            </div>
          </div>
          <button className="side-link logout" onClick={onLogout}>
            <LogOut size={18} />
            Sign out
          </button>
        </div>
      </aside>
      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <span className="eyebrow blue">GADGETHUB MANAGEMENT</span>
            <h1>{active}</h1>
          </div>
          <div className="admin-top-actions">
            <span className="live-dot">Store is active</span>
            <button className="btn btn-outline" onClick={onBack}>
              <Eye size={15} /> View store
            </button>
          </div>
        </header>
        {active === "Dashboard" && (
          <>
            <div className="welcome-row">
              <div>
                <h2>Welcome back 👋</h2>
                <p>Here's what's happening with your store today.</p>
              </div>
              <span className="date-chip">
                {new Date().toLocaleDateString("en-NG", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </div>
            <div className="stats-grid">
              {statCards.map(({ label, value, sub, icon: Icon, color }) => (
                <div className="stat-card" key={label}>
                  <div className={`stat-icon ${color}`}>
                    <Icon size={21} />
                  </div>
                  <div>
                    <span>{label}</span>
                    <strong>{value}</strong>
                    <small>{sub}</small>
                  </div>
                </div>
              ))}
            </div>
            <div className="dashboard-grid">
              <section className="panel sales-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Sales overview</h3>
                    <p>Order value across recent months</p>
                  </div>
                  <span className="tag-chip">Last 6 months</span>
                </div>
                <div className="chart">
                  <div className="chart-y">
                    <span>₦5m</span>
                    <span>₦4m</span>
                    <span>₦3m</span>
                    <span>₦2m</span>
                    <span>₦1m</span>
                  </div>
                  <div className="chart-bars">
                    {[28, 44, 39, 62, 73, 91].map((v, i) => (
                      <div className="bar-col" key={i}>
                        <div className="bar" style={{ height: `${v}%` }} />
                        <small>
                          {["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"][i]}
                        </small>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="chart-foot">
                  <span>
                    <i /> Delivered order revenue
                  </span>
                  <b>{money(totalRevenue)}</b>
                </div>
              </section>
              <section className="panel recent-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Recent orders</h3>
                    <p>Latest customer purchases</p>
                  </div>
                  <button
                    className="text-link"
                    onClick={() => onNavigate("Orders")}
                  >
                    View all <ArrowRight size={14} />
                  </button>
                </div>
                <div className="mini-order-list">
                  {orders.slice(0, 4).map((o) => (
                    <div className="mini-order" key={o.id}>
                      <div className="order-symbol">
                        <ShoppingBag size={17} />
                      </div>
                      <div className="mini-order-info">
                        <b>{o.customer}</b>
                        <small>
                          {o.id} · {o.date}
                        </small>
                      </div>
                      <div className="mini-order-end">
                        <b>{money(o.total)}</b>
                        <Status status={o.status} />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
            <section className="panel low-stock-panel">
              <div className="panel-heading">
                <div>
                  <h3>Stock needs attention</h3>
                  <p>Products with 5 or fewer units remaining</p>
                </div>
                <button
                  className="text-link"
                  onClick={() => onNavigate("Products")}
                >
                  Manage products <ArrowRight size={14} />
                </button>
              </div>
              {products.filter((p) => p.stock <= 5).length === 0 ? (
                <p className="muted">All products have healthy stock levels.</p>
              ) : (
                <div className="stock-alerts">
                  {products
                    .filter((p) => p.stock <= 5)
                    .map((p) => (
                      <div key={p.id}>
                        <img src={p.image} alt="" />
                        <span>
                          <b>{p.name}</b>
                          <small>{p.category}</small>
                        </span>
                        <strong
                          className={p.stock === 0 ? "out-text" : "low-text"}
                        >
                          {p.stock} left
                        </strong>
                      </div>
                    ))}
                </div>
              )}
            </section>
          </>
        )}
        {active === "Products" && (
          <>
            <div className="page-toolbar">
              <div>
                <h2>Product inventory</h2>
                <p>Manage your gadgets, prices and stock levels.</p>
              </div>
              <button className="btn btn-primary" onClick={onAdd}>
                <Plus size={17} /> Add product
              </button>
            </div>
            <div className="panel table-panel">
              <div className="table-tools">
                <label className="table-search">
                  <Search size={16} />
                  <input
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </label>
                <span className="muted">
                  {filteredProducts.length} products
                </span>
              </div>
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>PRODUCT</th>
                      <th>CATEGORY</th>
                      <th>PRICE</th>
                      <th>STOCK</th>
                      <th>STATUS</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((p) => (
                      <tr key={p.id}>
                        <td>
                          <div className="table-product">
                            <img src={p.image} alt="" />
                            <span>
                              <b>{p.name}</b>
                              <small>{p.brand}</small>
                            </span>
                          </div>
                        </td>
                        <td>{p.category}</td>
                        <td className="table-price">{money(p.price)}</td>
                        <td>
                          <div className="stock-stepper">
                            <button
                              onClick={() =>
                                setProducts((old) =>
                                  old.map((x) =>
                                    x.id === p.id
                                      ? {
                                          ...x,
                                          stock: Math.max(0, x.stock - 1),
                                        }
                                      : x,
                                  ),
                                )
                              }
                            >
                              <Minus size={12} />
                            </button>
                            <b>{p.stock}</b>
                            <button
                              onClick={() =>
                                setProducts((old) =>
                                  old.map((x) =>
                                    x.id === p.id
                                      ? { ...x, stock: x.stock + 1 }
                                      : x,
                                  ),
                                )
                              }
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                        </td>
                        <td>
                          <span
                            className={`status ${p.stock === 0 ? "cancelled" : p.stock <= 5 ? "pending" : "delivered"}`}
                          >
                            {p.stock === 0
                              ? "Out of stock"
                              : p.stock <= 5
                                ? "Low stock"
                                : "In stock"}
                          </span>
                        </td>
                        <td>
                          <div className="row-actions">
                            <button onClick={() => onEdit(p)} title="Edit">
                              <Pencil size={16} />
                            </button>
                            <button
                              className="danger-action"
                              onClick={() => onDelete(p.id)}
                              title="Delete"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredProducts.length === 0 && (
                  <div className="empty-state">No matching products.</div>
                )}
              </div>
            </div>
          </>
        )}
        {active === "Orders" && (
          <>
            <div className="page-toolbar">
              <div>
                <h2>Orders</h2>
                <p>Review purchases and keep order statuses up to date.</p>
              </div>
              <div className="order-filters">
                <label className="table-search">
                  <Search size={15} />
                  <input
                    placeholder="Search orders..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option>All</option>
                  {[
                    "Pending",
                    "Processing",
                    "Shipped",
                    "Delivered",
                    "Cancelled",
                  ].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="panel table-panel">
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>ORDER</th>
                      <th>CUSTOMER</th>
                      <th>DATE</th>
                      <th>ITEMS</th>
                      <th>TOTAL</th>
                      <th>STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map((o) => (
                      <tr key={o.id}>
                        <td>
                          <b>{o.id}</b>
                        </td>
                        <td>
                          <span className="customer-cell">
                            <b>{o.customer}</b>
                            <small>{o.email}</small>
                          </span>
                        </td>
                        <td>{o.date}</td>
                        <td>
                          {o.items.reduce((n, i) => n + i.qty, 0)} item(s)
                        </td>
                        <td className="table-price">{money(o.total)}</td>
                        <td>
                          <select
                            className={`status-select ${o.status.toLowerCase()}`}
                            value={o.status}
                            onChange={(e) =>
                              setOrders((old) =>
                                old.map((x) =>
                                  x.id === o.id
                                    ? { ...x, status: e.target.value }
                                    : x,
                                ),
                              )
                            }
                          >
                            {[
                              "Pending",
                              "Processing",
                              "Shipped",
                              "Delivered",
                              "Cancelled",
                            ].map((s) => (
                              <option key={s}>{s}</option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredOrders.length === 0 && (
                  <div className="empty-state">
                    No orders match your search.
                  </div>
                )}
              </div>
            </div>
          </>
        )}
        {active === "Analytics" && (
          <>
            <div className="page-toolbar">
              <div>
                <h2>Store performance</h2>
                <p>A quick look at how your gadget store is doing.</p>
              </div>
            </div>
            <div className="stats-grid">
              {[
                {
                  label: "Delivered revenue",
                  value: money(totalRevenue),
                  icon: Wallet,
                  color: "green",
                },
                {
                  label: "Orders received",
                  value: orders.length,
                  icon: ShoppingBag,
                  color: "blue",
                },
                {
                  label: "Average order value",
                  value: money(
                    orders.length
                      ? orders.reduce((n, o) => n + o.total, 0) / orders.length
                      : 0,
                  ),
                  icon: Activity,
                  color: "purple",
                },
                {
                  label: "Products listed",
                  value: products.length,
                  icon: Package,
                  color: "orange",
                },
              ].map(({ label, value, icon: Icon, color }) => (
                <div className="stat-card" key={label}>
                  <div className={`stat-icon ${color}`}>
                    <Icon size={21} />
                  </div>
                  <div>
                    <span>{label}</span>
                    <strong>{value}</strong>
                    <small>Based on current store data</small>
                  </div>
                </div>
              ))}
            </div>
            <div className="analytics-columns">
              <section className="panel">
                <h3>Top products by stock value</h3>
                <p className="muted">Price multiplied by available quantity</p>
                {[...products]
                  .sort((a, b) => b.price * b.stock - a.price * a.stock)
                  .slice(0, 5)
                  .map((p) => (
                    <div className="rank-row" key={p.id}>
                      <img src={p.image} alt="" />
                      <span>
                        <b>{p.name}</b>
                        <small>{p.stock} units available</small>
                      </span>
                      <strong>{money(p.price * p.stock)}</strong>
                    </div>
                  ))}
              </section>
              <section className="panel">
                <h3>Order status breakdown</h3>
                <p className="muted">Current orders by status</p>
                {[
                  "Pending",
                  "Processing",
                  "Shipped",
                  "Delivered",
                  "Cancelled",
                ].map((s) => {
                  const n = orders.filter((o) => o.status === s).length;
                  return (
                    <div className="breakdown" key={s}>
                      <div>
                        <span>{s}</span>
                        <b>{n}</b>
                      </div>
                      <div className="progress-track">
                        <i
                          style={{
                            width: `${orders.length ? (n / orders.length) * 100 : 0}%`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </section>
            </div>
          </>
        )}
        {active === "Settings" && (
          <>
            <div className="page-toolbar">
              <div>
                <h2>Store settings</h2>
                <p>Update the basic information customers see in your store.</p>
              </div>
            </div>
            <form
              className="panel settings-form"
              onSubmit={(e) => {
                e.preventDefault();
                setSettings({
                  ...settings,
                  delivery: Number(settings.delivery),
                });
                alert("Store settings saved in this browser.");
              }}
            >
              <div className="settings-heading">
                <div className="settings-icon">
                  <Settings />
                </div>
                <div>
                  <h3>General information</h3>
                  <p>Keep your store details up to date.</p>
                </div>
              </div>
              <div className="form-grid">
                <label>
                  Store name
                  <input
                    value={settings.storeName}
                    onChange={(e) =>
                      setSettings({ ...settings, storeName: e.target.value })
                    }
                  />
                </label>
                <label>
                  Contact email
                  <input
                    type="email"
                    value={settings.email}
                    onChange={(e) =>
                      setSettings({ ...settings, email: e.target.value })
                    }
                  />
                </label>
                <label>
                  Phone number
                  <input
                    value={settings.phone}
                    onChange={(e) =>
                      setSettings({ ...settings, phone: e.target.value })
                    }
                  />
                </label>
                <label>
                  Delivery fee (₦)
                  <input
                    type="number"
                    min="0"
                    value={settings.delivery}
                    onChange={(e) =>
                      setSettings({ ...settings, delivery: e.target.value })
                    }
                  />
                </label>
              </div>
              <button className="btn btn-primary">
                <Check size={16} /> Save changes
              </button>
            </form>
            <div className="panel settings-note">
              <ShieldCheck />
              <div>
                <b>Your store data</b>
                <p>
                  Products, orders and settings are currently saved in this
                  browser using localStorage. Connect a backend and database
                  before deploying for real customers.
                </p>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
