import { useState } from "react";
import { supabase } from "./supabaseClient";
import { Link, useNavigate } from "react-router-dom";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error } = await supabase.auth.signUp({ email, password });

    setLoading(false);

    if (error) {
      setError(error.message);
    } else {
      setSuccess(true);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Mulish:wght@400;500;600;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #EDEFF2; }

        .su-root {
          min-height: 100vh;
          background: #F9FAFB;
          font-family: 'Mulish', sans-serif;
          display: flex;
          flex-direction: column;
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
        }

        .su-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 28px 48px;
          border-bottom: 1px solid #E5E7EB;
          background: #ffffff;
        }
        .su-logo {
          font-family: 'Playfair Display', serif;
          font-weight: 900;
          font-size: 24px;
          color: #111827;
          letter-spacing: -0.5px;
          text-decoration: none;
        }
        .su-logo span { color: #F5C842; }

        .su-body {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 60px 24px;
        }

        .su-card {
          background: #fff;
          border: 1px solid #E5E7EB;
          border-radius: 20px;
          padding: 48px 40px;
          width: 100%;
          max-width: 420px;
        }

        .su-title {
          font-family: 'Playfair Display', serif;
          font-weight: 900;
          font-size: 32px;
          color: #111827;
          letter-spacing: -1px;
          margin-bottom: 6px;
        }
        .su-subtitle {
          font-size: 14px;
          color: #9CA3AF;
          margin-bottom: 32px;
        }

        .su-label {
          display: block;
          font-size: 13px;
          font-weight: 700;
          color: #374151;
          margin-bottom: 6px;
        }
        .su-input {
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
        .su-input:focus {
          border-color: #F5C842;
          box-shadow: 0 0 0 3px rgba(245,200,66,0.15);
        }
        .su-input::placeholder { color: #D1D5DB; }

        .su-btn {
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
        .su-btn:hover { background: #EAB800; }
        .su-btn:active { transform: scale(0.98); }
        .su-btn:disabled { opacity: 0.6; cursor: not-allowed; }

        .su-error {
          font-size: 13px;
          color: #EF4444;
          margin-bottom: 12px;
        }

        .su-signin {
          text-align: center;
          font-size: 13px;
          color: #9CA3AF;
          margin-top: 20px;
        }
        .su-signin a {
          color: #111827;
          font-weight: 700;
          text-decoration: none;
        }
        .su-signin a:hover { text-decoration: underline; }

        .su-success {
          text-align: center;
          animation: fadeUp 0.4s ease;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .su-success-icon {
          font-size: 40px;
          margin-bottom: 16px;
        }
        .su-success-title {
          font-family: 'Playfair Display', serif;
          font-size: 26px;
          font-weight: 700;
          color: #111827;
          margin-bottom: 8px;
        }
        .su-success-sub {
          font-size: 14px;
          color: #9CA3AF;
          line-height: 1.6;
        }
      `}</style>

      <div className="su-root">
        <nav className="su-nav">
          <Link to="/" className="su-logo">pub<span>stumble</span></Link>
        </nav>

        <div className="su-body">
          <div className="su-card">
            {success ? (
              <div className="su-success">
                <div className="su-success-icon">🍺</div>
                <div className="su-success-title">Check your email!</div>
                <div className="su-success-sub">We sent you a confirmation link. Click it to activate your account and start stumbling.</div>
              </div>
            ) : (
              <>
                <div className="su-title">Create account</div>
                <div className="su-subtitle">Join Pubstumble and start building crawls.</div>

                <form onSubmit={handleSubmit}>
                  <label className="su-label">Email</label>
                  <input
                    className="su-input"
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <label className="su-label">Password</label>
                  <input
                    className="su-input"
                    type="password"
                    placeholder="minimum 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  {error && <div className="su-error">{error}</div>}
                  <button className="su-btn" type="submit" disabled={loading}>
                    {loading ? "Creating account..." : "Create account"}
                  </button>
                </form>

                <div className="su-signin">
                  Already have an account? <Link to="/signin">Sign in</Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}