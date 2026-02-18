import { useState } from "react";
import { supabase } from "./supabaseClient";
import { Link } from 'react-router-dom';

export default function PubstumbleSplash() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setError(null);

    const { error } = await supabase
      .from("early_access")
      .insert([{ email }]);

    setLoading(false);

    if (error) {
      if (error.code === "23505") {
        // Duplicate email — still show success, no need to alarm them
        setSubmitted(true);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } else {
      setSubmitted(true);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Mulish:wght@400;500;600;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body { background: #EDEFF2; }

        .ps-root {
          min-height: 100vh;
          background: #F9FAFB;
          color: #111827;
          font-family: 'Mulish', sans-serif;
          display: flex;
          flex-direction: column;
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
        }

        /* NAV */
        .ps-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 28px 48px;
          border-bottom: 1px solid #E5E7EB;
          background: #ffffff;
        }
        .ps-logo {
          font-family: 'Playfair Display', serif;
          font-weight: 900;
          font-size: 24px;
          color: #111827;
          letter-spacing: -0.5px;
        }
        .ps-logo span { color: #F5C842; }
        .ps-nav-link {
          font-size: 14px;
          font-weight: 600;
          color: #6B7280;
          text-decoration: none;
          transition: color 0.2s;
        }
        .ps-nav-link:hover { color: #111827; }

        /* HERO */
        .ps-hero {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 100px 24px 80px;
        }

        .ps-eyebrow {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: #9CA3AF;
          margin-bottom: 28px;
        }

        .ps-headline {
          font-family: 'Playfair Display', serif;
          font-weight: 900;
          font-size: clamp(56px, 9vw, 104px);
          line-height: 1.0;
          letter-spacing: -2px;
          color: #111827;
          margin-bottom: 8px;
        }

        .ps-headline-italic {
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          font-style: italic;
          font-size: clamp(32px, 5vw, 56px);
          color: #F5C842;
          letter-spacing: -1px;
          margin-bottom: 36px;
        }

        .ps-subline {
          font-size: clamp(15px, 2vw, 18px);
          color: #6B7280;
          max-width: 420px;
          line-height: 1.7;
          margin-bottom: 52px;
          font-weight: 400;
        }

        /* FORM */
        .ps-form {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          width: 100%;
          max-width: 400px;
        }
        .ps-input-row {
          display: flex;
          width: 100%;
          border: 1.5px solid #E5E7EB;
          border-radius: 12px;
          overflow: hidden;
          background: #fff;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .ps-input-row.focused {
          border-color: #F5C842;
          box-shadow: 0 0 0 3px rgba(245,200,66,0.15);
        }
        .ps-input {
          flex: 1;
          border: none;
          outline: none;
          padding: 15px 18px;
          font-size: 15px;
          color: #111827;
          font-family: 'Mulish', sans-serif;
          background: transparent;
        }
        .ps-input::placeholder { color: #D1D5DB; }
        .ps-btn {
          background: #F5C842;
          color: #111827;
          border: none;
          padding: 13px 22px;
          font-size: 14px;
          font-weight: 700;
          font-family: 'Mulish', sans-serif;
          cursor: pointer;
          transition: background 0.2s, transform 0.1s;
          white-space: nowrap;
          margin: 4px;
          border-radius: 9px;
        }
        .ps-btn:hover { background: #EAB800; }
        .ps-btn:active { transform: scale(0.97); }

        .ps-fine-print {
          font-size: 12px;
          color: #9CA3AF;
        }

        /* SUCCESS */
        .ps-success {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          animation: fadeUp 0.4s ease;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .ps-success-icon {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: #F3F4F6;
          border: 1.5px solid #E5E7EB;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          margin-bottom: 8px;
        }
        .ps-success-title {
          font-family: 'Playfair Display', serif;
          font-size: 24px;
          font-weight: 700;
          color: #111827;
        }
        .ps-success-sub {
          font-size: 14px;
          color: #9CA3AF;
        }

        /* DIVIDER */
        .ps-divider {
          width: calc(100% - 96px);
          max-width: 760px;
          margin: 0 auto;
          height: 1px;
          background: #E5E7EB;
        }

        /* FEATURES */
        .ps-features-wrap {
          padding: 64px 24px 80px;
          max-width: 860px;
          margin: 0 auto;
          width: 100%;
        }
        .ps-features-label {
          text-align: center;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: #D1D5DB;
          margin-bottom: 36px;
        }
        .ps-features {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }
        .ps-feature {
          background: #fff;
          border: 1px solid #E5E7EB;
          border-radius: 16px;
          padding: 28px 24px;
          transition: box-shadow 0.2s, transform 0.2s;
        }
        .ps-feature:hover {
          box-shadow: 0 4px 20px rgba(0,0,0,0.05);
          transform: translateY(-2px);
        }
        .ps-feature-icon { font-size: 26px; margin-bottom: 14px; }
        .ps-feature-title {
          font-family: 'Playfair Display', serif;
          font-size: 17px;
          font-weight: 700;
          color: #111827;
          margin-bottom: 8px;
        }
        .ps-feature-desc {
          font-size: 13px;
          color: #9CA3AF;
          line-height: 1.6;
        }

        /* FOOTER */
        .ps-footer {
          text-align: center;
          padding: 24px;
          font-size: 12px;
          color: #D1D5DB;
          border-top: 1px solid #F3F4F6;
        }

        @media (max-width: 640px) {
          .ps-nav { padding: 20px 24px; }
          .ps-features { grid-template-columns: 1fr; }
          .ps-divider { width: calc(100% - 48px); }
          .ps-input-row { flex-direction: column; }
          .ps-btn { margin: 0 4px 4px; }
        }
      `}</style>

      <div className="ps-root">
        {/* NAV */}
        <nav className="ps-nav">
          <div className="ps-logo">pub<span>stumble</span></div>
          <Link to="/signin" className="ps-nav-link">Sign in</Link>
        </nav>

        {/* HERO */}
        <section className="ps-hero">
          <div className="ps-eyebrow">Pub crawls, reimagined</div>
          <h1 className="ps-headline">Stumble with</h1>
          <div className="ps-headline-italic">purpose.</div>
          <p className="ps-subline">
            Discover, create, and share pub crawls in any city. Follow locals, find hidden gems, and make the night yours.
          </p>

          {submitted ? (
            <div className="ps-success">
              <div className="ps-success-icon">🍺</div>
              <div className="ps-success-title">You're on the list!</div>
              <div className="ps-success-sub">We'll let you know when it's time to stumble.</div>
            </div>
          ) : (
            <form className="ps-form" onSubmit={handleSubmit}>
              <div className={`ps-input-row${focused ? " focused" : ""}`}>
                <input
                  className="ps-input"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  required
                />
                <button className="ps-btn" type="submit" disabled={loading}>
                  {loading ? "Joining..." : "Get early access"}
                </button>
              </div>
              {error && <div style={{ fontSize: 13, color: "#EF4444" }}>{error}</div>}
              <div className="ps-fine-print">No spam. Just your next great night out.</div>
            </form>
          )}
        </section>

        <div className="ps-divider" />

        {/* FEATURES */}
        <div className="ps-features-wrap">
          <div className="ps-features-label">Everything you need for a great night</div>
          <div className="ps-features">
            {[
              { icon: "🗺️", title: "Build a crawl", desc: "Map out your perfect night — venues, vibes, and drink stops." },
              { icon: "🍻", title: "Follow the locals", desc: "Discover crawls made by people who actually know the city." },
              { icon: "🔍", title: "Filter your night", desc: "Beer, cocktails, food — find crawls that match your vibe." },
            ].map((f) => (
              <div className="ps-feature" key={f.title}>
                <div className="ps-feature-icon">{f.icon}</div>
                <div className="ps-feature-title">{f.title}</div>
                <div className="ps-feature-desc">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* FOOTER */}
        <footer className="ps-footer">© 2025 Pubstumble · pubstumble.com</footer>
      </div>
    </>
  );
}