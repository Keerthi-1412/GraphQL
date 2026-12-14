import { createContext, useContext, useState, useEffect } from 'react';

// Decode the JWT payload, returns null if the token is malformed
const parseJwt = (token) => {
  try {
    // Strip quotes in case the token was stored JSON stringified
    let cleanToken = token;
    if (token.startsWith('"') && token.endsWith('"')) {
      cleanToken = token.slice(1, -1);
    }

    const parts = cleanToken.split('.');
    if (parts.length !== 3) {
      throw new Error('Invalid JWT structure');
    }

    return JSON.parse(atob(parts[1]));
  } catch (e) {
    console.error('Token parsing failed:', e);
    return null;
  }
};

// Pull the Hasura user id and roles out of the decoded token
const getHasuraClaims = (decodedToken) => {
  if (!decodedToken) return null;
  const claims = decodedToken['https://hasura.io/jwt/claims'];
  return {
    userId: claims?.['x-hasura-user-id'],
    role: claims?.['x-hasura-default-role'],
    allowedRoles: claims?.['x-hasura-allowed-roles'] || []
  };
};

// Shape of the user object kept in state
const buildUser = (decoded) => ({
  id: getHasuraClaims(decoded)?.userId || decoded.sub,
  jwt: decoded,
  claims: getHasuraClaims(decoded)
});

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore the session from localStorage on first load
  useEffect(() => {
    const storedToken = localStorage.getItem('authToken');
    if (storedToken) {
      try {
        const decoded = parseJwt(storedToken);
        if (!decoded || decoded.exp * 1000 < Date.now()) {
          localStorage.removeItem('authToken');
        } else {
          setToken(storedToken);
          setUser(buildUser(decoded));
        }
      } catch (error) {
        localStorage.removeItem('authToken');
        console.error('Auth initialization error:', error);
      }
    }
    setIsLoading(false);
  }, []);

  const login = (newToken) => {
    if (!newToken || typeof newToken !== 'string' || !newToken.includes('.')) {
      throw new Error('Invalid token format');
    }

    const decoded = parseJwt(newToken);
    if (!decoded) throw new Error('Invalid token');

    localStorage.setItem('authToken', newToken.trim());
    setToken(newToken);
    setUser(buildUser(decoded));
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, isLoading, login, logout, parseJwt }}>
      {!isLoading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
