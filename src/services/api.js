
const API_URL = import.meta.env.VITE_API_URL || '';

async function request(endpoint, options = {}) {
  let response;

    try {
        response = await fetch(`${API_URL}${endpoint}`, {
              ...options,
                    credentials: 'include',
                          headers: {
                                  'Content-Type': 'application/json',
                                          ...options.headers,
                                                },
                                                    });
                                                      } catch {
                                                          throw new Error(
                                                                'Unable to connect to the server. Check your internet connection.'
                                                                    );
                                                                      }

                                                                        const data = await response.json().catch(() => ({}));

                                                                          if (!response.ok) {
                                                                              throw new Error(
                                                                                    data.message || data.error || 'Something went wrong. Please try again.'
                                                                                        );
                                                                                          }

                                                                                            return data;
                                                                                            }

                                                                                            export const authAPI = {
                                                                                              register: (details) =>
                                                                                                  request('/api/auth/register', {
                                                                                                        method: 'POST',
                                                                                                              body: JSON.stringify(details),
                                                                                                                  }),

                                                                                                                    login: (details) =>
                                                                                                                        request('/api/auth/login', {
                                                                                                                              method: 'POST',
                                                                                                                                    body: JSON.stringify(details),
                                                                                                                                        }),

                                                                                                                                          me: () => request('/api/auth/me'),

                                                                                                                                            logout: () =>
                                                                                                                                                request('/api/auth/logout', {
                                                                                                                                                      method: 'POST',
                                                                                                                                                          }),
                                                                                                                                                          };
                                                                                                                                                          