import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    const storedRole = localStorage.getItem('role');
    const storedToken = localStorage.getItem('token');

    if (storedUser && storedRole && storedToken) {
      setUser(storedUser);
      setRole(storedRole);
      setToken(storedToken);
    }
  }, []);

  const login = (userData, userRole, userToken) => {
    localStorage.setItem('user', JSON.stringify(userData || {}));
    localStorage.setItem('role', userRole);
    localStorage.setItem('token', userToken);

    setUser(userData);
    setRole(userRole);
    setToken(userToken);
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
    setRole(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, role, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export default AuthContext;