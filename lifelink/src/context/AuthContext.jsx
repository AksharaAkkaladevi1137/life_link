import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('ll_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user) localStorage.setItem('ll_user', JSON.stringify(user));
    else localStorage.removeItem('ll_user');
  }, [user]);

  const loginDonor = (data) => {
    const donor = {
      id: Date.now(),
      role: 'donor',
      name: data.name || 'Arjun Sharma',
      email: data.email,
      phone: data.phone,
      bloodGroup: data.bloodGroup || 'O+',
      location: data.location || 'Hyderabad',
      available: true,
      donations: 8,
      lastDonation: '2024-10-15',
    };
    setUser(donor);
    return donor;
  };

  const loginRecipient = (data) => {
    const recipient = {
      id: Date.now(),
      role: 'recipient',
      name: data.name || 'Kavya Menon',
      email: data.email,
      phone: data.phone,
      bloodGroup: data.bloodGroup || 'O+',
      location: data.location || 'Hyderabad',
      relation: data.relation || 'self',
    };
    setUser(recipient);
    return recipient;
  };

  const loginAdmin = () => {
    setUser({ id: 0, role: 'admin', name: 'Admin User', email: 'admin@lifelink.in' });
  };

  const logout = () => setUser(null);

  const updateUser = (fields) => setUser(prev => ({ ...prev, ...fields }));

  return (
    <AuthContext.Provider value={{ user, loginDonor, loginRecipient, loginAdmin, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
