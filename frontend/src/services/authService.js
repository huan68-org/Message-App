import api from "@/lib/axios";

/**
 * Auth Service - Xử lý tất cả API calls liên quan đến authentication
 */
export const authService = {
  /**
   * Đăng ký tài khoản mới
   * @param {string} username - Tên đăng nhập
   * @param {string} password - Mật khẩu
   * @param {string} email - Email
   * @param {string} firstName - Tên
   * @param {string} lastName - Họ
   * @returns {Promise<Object>} Response data từ server
   */
  signUp: async (username, password, email, firstName, lastName) => {
    const res = await api.post(
      "/auth/signup",
      { username, password, email, firstName, lastName },
      { withCredentials: true }
    );

    return res.data;
  },

  /**
   * Đăng nhập
   * @param {string} username - Tên đăng nhập
   * @param {string} password - Mật khẩu
   * @returns {Promise<Object>} Response data (access token)
   */
  signIn: async (username, password) => {
    const res = await api.post(
      "/auth/signin",
      { username, password },
      { withCredentials: true }
    );
    return res.data; // access token
  },

  /**
   * Đăng xuất
   * @returns {Promise<Object>} Response từ server
   */
  signOut: async () => {
    return api.post("/auth/signout", {}, { withCredentials: true });
  },

  /**
   * Lấy thông tin user hiện tại
   * @returns {Promise<Object>} User object
   */
  fetchMe: async () => {
    const res = await api.get("/users/me", { withCredentials: true });
    return res.data.user;
  },

  /**
   * Refresh access token
   * @returns {Promise<string>} New access token
   */
  refresh: async () => {
    const res = await api.post("/auth/refresh", {}, { withCredentials: true });
    return res.data.accessToken;
  },
};
