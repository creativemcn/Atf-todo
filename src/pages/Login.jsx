
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { user, login } = useAuth();
    const navigate = useNavigate();

      const [email, setEmail] = useState('');
        const [password, setPassword] = useState('');
          const [error, setError] = useState('');
            const [submitting, setSubmitting] = useState(false);

              if (user) return <Navigate to="/dashboard" replace />;

                async function handleSubmit(e) {
                    e.preventDefault();
                        setError('');
                            setSubmitting(true);

                                try {
                                      await login({ email, password });
                                            navigate('/dashboard', { replace: true });
                                                } catch (err) {
                                                      setError(err.message);
                                                          } finally {
                                                                setSubmitting(false);
                                                                    }
                                                                      }

                                                                        return (
                                                                            <main className="auth-page">
                                                                                  <form className="auth-card" onSubmit={handleSubmit}>
                                                                                          <div className="brand">ATF<span>.</span></div>

                                                                                                  <h1>Welcome back</h1>
                                                                                                          <p>Log in to manage your tasks.</p>

                                                                                                                  {error && <div className="error-message">{error}</div>}

                                                                                                                          <label>Email address</label>
                                                                                                                                  <input
                                                                                                                                            type="email"
                                                                                                                                                      value={email}
                                                                                                                                                                onChange={(e) => setEmail(e.target.value)}
                                                                                                                                                                          placeholder="you@example.com"
                                                                                                                                                                                    required
                                                                                                                                                                                            />

                                                                                                                                                                                                    <label>Password</label>
                                                                                                                                                                                                            <input
                                                                                                                                                                                                                      type="password"
                                                                                                                                                                                                                                value={password}
                                                                                                                                                                                                                                          onChange={(e) => setPassword(e.target.value)}
                                                                                                                                                                                                                                                    placeholder="Enter your password"
                                                                                                                                                                                                                                                              required
                                                                                                                                                                                                                                                                      />

                                                                                                                                                                                                                                                                              <button disabled={submitting}>
                                                                                                                                                                                                                                                                                        {submitting ? 'Logging in...' : 'Log in'}
                                                                                                                                                                                                                                                                                                </button>

                                                                                                                                                                                                                                                                                                        <div className="auth-footer">
                                                                                                                                                                                                                                                                                                                  Don't have an account? <Link to="/register">Sign up</Link>
                                                                                                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                                                                                                                </form>
                                                                                                                                                                                                                                                                                                                                    </main>
                                                                                                                                                                                                                                                                                                                                      );
                                                                                                                                                                                                                                                                                                                                      }
                                                                                                                                                                                                                                                                                                                                      