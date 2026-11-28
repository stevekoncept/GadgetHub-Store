import React, { useState } from "react";
import { ArrowRight, ChevronLeft, Eye, ShieldCheck } from "lucide-react";
import Logo from "./Logo";

export default function AdminLogin({ onSubmit, error, onBack }) {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <main className="admin-login-screen">
      <section className="admin-login-card">
        <button className="login-back" onClick={onBack}>
          <ChevronLeft size={16} /> Back to storefront
        </button>
        <div className="login-brand">
          <Logo />
          <span>ADMIN ACCESS</span>
        </div>
        <div className="login-icon">
          <ShieldCheck size={27} />
        </div>
        <h1>Welcome back</h1>
        <p className="login-subtitle">
          Sign in to manage your GagdetHub store.
        </p>
        <form onSubmit={onSubmit} className="login-form">
          <label>
            Email address
            <input
              type="email"
              name="email"
              placeholder="johndoe@gmail.com"
              autoComplete="username"
              required
            />
          </label>
          <label>
            Password
            <div className="password-field">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                <Eye size={17} />
              </button>
            </div>
          </label>
          {error && (
            <p className="login-error" role="alert">
              {error}
            </p>
          )}
          <button className="btn btn-primary full login-submit">
            Sign in to dashboard <ArrowRight size={16} />
          </button>
        </form>
        <div className="login-security">
          <ShieldCheck size={15} />
          <span>Restricted area · Authorized administrators only</span>
        </div>
        {/* <div className="demo-credentials">
          <b>Demo login</b>
          <span>Email: admin@techhub.ng</span>
          <span>Password: TechHub123!</span>
        </div> */}
      </section>
      <div className="login-footer">
        © 2026 GagdetHub. Store management portal.
      </div>
    </main>
  );
}
