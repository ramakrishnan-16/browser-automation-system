import API from "./api";

const authService = {
  /**
   * Register User
   */
  register: async (userData) => {
    try {
      const response = await API.post(
        "/auth/register",
        userData
      );

      return response.data;
    } catch (error) {
      throw (
        error.response?.data || {
          message: "Registration failed",
        }
      );
    }
  },

  /**
   * Login User
   */
  login: async (credentials) => {
    try {
      const response = await API.post(
        "/auth/login",
        credentials
      );

      const { token, user } =
        response.data;

      if (token) {
        localStorage.setItem(
          "token",
          token
        );
      }

      if (user) {
        localStorage.setItem(
          "user",
          JSON.stringify(user)
        );
      }

      return response.data;
    } catch (error) {
      throw (
        error.response?.data || {
          message: "Login failed",
        }
      );
    }
  },

  /**
   * Logout User
   */
  logout: () => {
    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "user"
    );
  },

  /**
   * Get Current User
   */
  getCurrentUser: () => {
    const user =
      localStorage.getItem("user");

    return user
      ? JSON.parse(user)
      : null;
  },

  /**
   * Get Token
   */
  getToken: () => {
    return localStorage.getItem(
      "token"
    );
  },

  /**
   * Check Authentication
   */
  isAuthenticated: () => {
    return !!localStorage.getItem(
      "token"
    );
  },
};

export default authService;