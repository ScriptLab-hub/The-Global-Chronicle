import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { loginUser } from '../services/authService';

// A simple JWT decoder
const decodeToken = (token: string) => {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch (e) {
    return null;
  }
};

// Define the shape of the user object
interface User {
  username: string;
  role: 'user' | 'admin';
}

// Define the shape of the context
interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

// Create the context with a default value
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      const decoded = decodeToken(storedToken);
      if (decoded && decoded.user) {
        setUser({ username: decoded.user.username, role: decoded.user.role });
        setToken(storedToken);
      } else {
        // Clear invalid token
        localStorage.removeItem('token');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (username: string, password: string) => {
    const response = await loginUser(username, password);
    if (response.token) {
      localStorage.setItem('token', response.token);
      const decoded = decodeToken(response.token);
      if (decoded && decoded.user) {
        setUser({ username: decoded.user.username, role: decoded.user.role });
        setToken(response.token);
      }
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};