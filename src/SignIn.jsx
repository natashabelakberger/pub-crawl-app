import { useState } from "react";
import { supabase } from "./supabaseClient";
import { Link, useNavigate } from "react-router-dom";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);

    if (error) {
      setError(error.message);
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Mulish:wght@400;500;600;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #EDEFF2; }

        .si-root {
          min-height: 100vh;
          background: #F9FAFB;
          font-family: 'Mulish', sans-serif;
          display: flex;
          flex-direction: column;
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
        }

        .si-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 28px 48px;
          border-bottom: 1px solid #E5E7EB;
          background: #ffffff;
        }
        .si-logo {
          font-family: 'Playfair Display', serif;
          font-weight: 900;
          font-size: 24px;
          color: #111827;
          letter-spacing: -0.5px;
          text-decoration: none;
        }
        .si-logo span { color: #F5C842; }

        .si-body {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 60px 24px;
        }

        .si-card {
          background: #fff;
          border: 1px solid #E5E7EB;
          border-radius: 20px;
          padding: 48px 40px;
          width: 100%;
          max-width: 420px;
        }

        .si-title {
          font-family: 'Playfair Display', serif;
          font-weight: 900;
          font-size: 32px;
          color: #111827;
          letter-spacing: -1px;
          margin-bottom: 6px;
        }
        .si-subtitle {
          font-size: 14px;
          color: #9CA3AF;
          margin-bottom: 32px;
        }

        .si-label {
          display: block;
          font-size: 13px;
          font-weight: 700;
          color: #374151;
          margin-bottom: 6px;
        }
        .si-input {
          width: 100%;
          border: 1.5px solid #E5E7EB;
          border-radius: 10px;
          padding: 13px 16px;
          font-size: 15px;
          font-family: 'Mulish', sans-serif;
          color: #111827;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
          margin-bottom: 16px;
          background: #fff;
        }
        .si-input:focus {
          border-color: #F5C842;
          box-shadow: 0 0 0 3px rgba(245,200,66,0.15);
        }
        .si-input::placeholder { color: #D1D5DB; }

        .si-btn {
          width: 100%;
          background: #F5C842;
          color: #111827;
          border: none;
          border-radius: 10px;
          padding: 14px;
          font-size: 15px;
          font-weight: 700;
          font-family: 'Mulish', sans-serif;
          cursor: pointer;
          transition: background 0.2s, transform 0.1s;
          margin-top: 4px;
        }
        .si-btn:hover { background: #EAB800; }
        .si-btn:active { transform: scale(0.98); }
        .si-btn:disabled { opacity: 0.6; cursor: not-allowed; }

        .si-error {
          font-size: 13px;
          color: #EF4444;
          margin-bottom: 12px;
        }

        .si-signup {
          text-align: center;
          font-size: 13px;
          color: #9CA3AF;
          margin-top: 20px;
        }
        .si-signup a {
          color: #111827;
          font-weight: 700;
          text-decoration: none;
        }
        .si-signup a:hover { text-decoration: underline; }

        .si-forgot {
          text-align: right;
          margin-top: -10px;
          margin-bottom: 16px;
        }
        .si-forgot a {
          font-size: 12px;
          color: #9CA3AF;
          text-decoration: none;
        }
        .si-forgot a:hover { color: #111827; }
      `}</style>

      <div className="si-root">
        <nav className="si-nav">
          <Link to="/" className="si-logo">pub<span>stumble</span></Link>
        </nav>

        <div className="si-body">
          <div className="si-card">
            <div className="si-title">Welcome back</div>
            <div className="si-subtitle">Sign in to your Pubstumble account.</div>

            <form onSubmit={handleSubmit}>
              <label className="si-label">Email</label>
              <input
                className="si-input"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <label className="si-label">Password</label>
              <input
                className="si-input"
                type="password"
                placeholder="your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <div className="si-forgot"><a href="#">Forgot password?</a></div>
              {error && <div className="si-error">{error}</div>}
              <button className="si-btn" type="submit" disabled={loading}>
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </form>

            <div className="si-signup">
              Don't have an account? <Link to="/signup">Sign up</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}