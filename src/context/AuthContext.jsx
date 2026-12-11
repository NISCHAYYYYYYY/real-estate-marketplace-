import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';

const AuthContext = createContext(null);

const DEMO_USERS = {
  owner: {
    id: "user-owner-1",
    name: "Rajesh Sharma",
    email: "rajesh.sharma@backstreetproperties.in",
    phone: "+91 98450 12890",
    role: "owner",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    city: "Bangalore",
    isVerified: true,
  },
  buyer: {
    id: "user-buyer-1",
    name: "Priya Nair",
    email: "priya.nair@gmail.com",
    phone: "+91 98711 54320",
    role: "buyer",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    city: "Mumbai",
    isVerified: true,
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('backstreet_user') || localStorage.getItem('estatehub_user');
      return stored ? JSON.parse(stored) : DEMO_USERS.owner;
    } catch {
      return DEMO_USERS.owner;
    }
  });

  const { showToast } = useToast();

  useEffect(() => {
    if (user) {
      localStorage.setItem('backstreet_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('backstreet_user');
    }
  }, [user]);

  const login = (email, password, role = "buyer") => {
    const newUser = {
      id: `user-${Date.now()}`,
      name: email.split('@')[0].replace('.', ' '),
      email,
      phone: "+91 98000 00000",
      role,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80",
      city: "Bangalore",
      isVerified: true,
    };
    setUser(newUser);
    showToast(`Welcome back, ${newUser.name}!`, 'success');
    return newUser;
  };

  const register = (data) => {
    const newUser = {
      id: `user-${Date.now()}`,
      name: data.name,
      email: data.email,
      phone: data.phone || "+91 98000 00000",
      role: data.role || "buyer",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80",
      city: data.city || "Bangalore",
      isVerified: true,
    };
    setUser(newUser);
    showToast(`Account created! Logged in as ${newUser.name}`, 'success');
    return newUser;
  };

  const logout = () => {
    setUser(null);
    showToast('You have been logged out.', 'info');
  };

  const loginAsDemo = (type = 'owner') => {
    const demo = DEMO_USERS[type] || DEMO_USERS.owner;
    setUser(demo);
    showToast(`Switched to demo ${demo.role}: ${demo.name}`, 'success');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        loginAsDemo,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
