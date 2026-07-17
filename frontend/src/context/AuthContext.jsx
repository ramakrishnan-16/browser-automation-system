import {
  createContext,
  useState,
  useEffect,
} from "react";

import authService from "../services/authService";

export const AuthContext =
  createContext();

export const AuthProvider = ({
  children,
}) => {
  const [user, setUser] =
    useState(
      authService.getCurrentUser()
    );

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    try {
      const currentUser =
        authService.getCurrentUser();

      if (currentUser) {
        setUser(currentUser);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Register
   */
  const register = async (
    userData
  ) => {
    const data =
      await authService.register(
        userData
      );

    if (data.user) {
      setUser(data.user);
    }

    return data;
  };

  /**
   * Login
   */
  const login = async (
    credentials
  ) => {
    const data =
      await authService.login(
        credentials
      );

    if (data.user) {
      setUser(data.user);
    }

    return data;
  };

  /**
   * Logout
   */
  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const isAuthenticated =
    authService.isAuthenticated();

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated,

        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;