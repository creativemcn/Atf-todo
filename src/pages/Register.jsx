
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { user, register } = useAuth();
    const navigate = useNavigate();

      const [name, setName] = useState('');
        const [email, setEmail] = useState('');
          const [password, setPassword] = useState('');
            const [error, setError] = useState('');
              const [submitting, setSubmitting] = useState(false);

                if (user) return <Navigate to="/dashboard" replace />;

                  async function handleSubmit(e) {
                      e.preventDefault();
                          setError('');

                              if (password.length < 8) {
                                    setError('Password must contain at least 8 characters.');
                                          return;
                                              }

                                                  setSubmitting(true);

                                                      try {
                                                            await register({ name, email, password });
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

                                                                                                                        <h1>Create your account</h1>
                                                                                                                                <p>Organise your tasks, one list at a time.</p>

                                                                                                                                        {error && <div className="error-message">{error}</div>}

                                                                                                                                                <label>Full name</label>
                                                                                                                                                        <input
                                                                                                                                                                  value={name}
                                                                                                                                                                            onChange={(e) => setName(e.target.value)}
                                                                                                                                                                                      placeholder="Your name"
                                                                                                                                                                                                required
                                                                                                                                                                                                        />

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
                                                                                                                                                                                                                                                                                                                                          placeholder="At least 8 characters"
                                                                                                                                                                                                                                                                                                                                                    minLength={8}
                                                                                                                                                                                                                                                                                                                                                              required
                                                                                                                                                                                                                                                                                                                                                                      />

                                                                                                                                                                                                                                                                                                                                                                              <button disabled={submitting}>
                                                                                                                                                                                                                                                                                                                                                                                        {submitting ? 'Creating account...' : 'Create account'}
                                                                                                                                                                                                                                                                                                                                                                                                </button>

                                                                                                                                                                                                                                                                                                                                                                                                        <div className="auth-footer">
                                                                                                                                                                                                                                                                                                                                                                                                                  Already registered? <Link to="/login">Log in</Link>
                                                                                                                                                                                                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                                                                                                                                                                                                                </form>
                                                                                                                                                                                                                                                                                                                                                                                                                                    </main>
                                                                                                                                                                                                                                                                                                                                                                                                                                      );
                                                                                                                                                                                                                                                                                                                                                                                                                                      }
                                                                                                                                                                                                                                                                                                                                                                                                                                      