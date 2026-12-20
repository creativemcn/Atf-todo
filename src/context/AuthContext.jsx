
import {
  createContext,
    useContext,
      useEffect,
        useState,
        } from 'react';

        import { authAPI } from '../services/api';

        const AuthContext = createContext(null);

        export function AuthProvider({ children }) {
          const [user, setUser] = useState(null);
            const [loading, setLoading] = useState(true);

              useEffect(() => {
                  let active = true;

                      authAPI.me()
                            .then((data) => {
                                    if (active) setUser(data.user);
                                          })
                                                .catch(() => {
                                                        if (active) setUser(null);
                                                              })
                                                                    .finally(() => {
                                                                            if (active) setLoading(false);
                                                                                  });

                                                                                      return () => {
                                                                                            active = false;
                                                                                                };
                                                                                                  }, []);

                                                                                                    async function login(credentials) {
                                                                                                        const data = await authAPI.login(credentials);
                                                                                                            setUser(data.user);
                                                                                                                return data.user;
                                                                                                                  }

                                                                                                                    async function register(details) {
                                                                                                                        const data = await authAPI.register(details);
                                                                                                                            setUser(data.user);
                                                                                                                                return data.user;
                                                                                                                                  }

                                                                                                                                    async function logout() {
                                                                                                                                        await authAPI.logout();
                                                                                                                                            setUser(null);
                                                                                                                                              }

                                                                                                                                                return (
                                                                                                                                                    <AuthContext.Provider
                                                                                                                                                          value={{ user, loading, login, register, logout }}
                                                                                                                                                              >
                                                                                                                                                                    {children}
                                                                                                                                                                        </AuthContext.Provider>
                                                                                                                                                                          );
                                                                                                                                                                          }

                                                                                                                                                                          export function useAuth() {
                                                                                                                                                                            const context = useContext(AuthContext);

                                                                                                                                                                              if (!context) {
                                                                                                                                                                                  throw new Error('useAuth must be used inside AuthProvider');
                                                                                                                                                                                    }

                                                                                                                                                                                      return context;
                                                                                                                                                                                      }
                                                                                                                                                                                      