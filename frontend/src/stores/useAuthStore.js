import { create } from "zustand";
import { toast } from "sonner";
import { authService } from "@/services/authService";

/**
 * Zustand Store cho Authentication
 * 
 * @typedef {Object} AuthState
 * @property {string|null} accessToken - JWT access token
 * @property {Object|null} user - User object
 * @property {boolean} loading - Loading state
 * @property {Function} setAccessToken - Set access token
 * @property {Function} clearState - Clear all auth state
 * @property {Function} signUp - Sign up new user
 * @property {Function} signIn - Sign in user
 * @property {Function} signOut - Sign out user
 * @property {Function} fetchMe - Fetch current user info
 * @property {Function} refresh - Refresh access token
 */
export const useAuthStore = create((set, get) => ({
  // ==================== STATE ====================
  accessToken: null,
  user: null,
  loading: false,

  // ==================== ACTIONS ====================

  /**
   * Set access token
   * @param {string} accessToken - JWT token
   */
  setAccessToken: (accessToken) => {
    set({ accessToken });
  },

  /**
   * Clear all auth state (logout)
   */
  clearState: () => {
    set({ accessToken: null, user: null, loading: false });
  },

  /**
   * Sign up new user
   * @param {string} username - Username
   * @param {string} password - Password
   * @param {string} email - Email
   * @param {string} firstName - First name
   * @param {string} lastName - Last name
   */
  signUp: async (username, password, email, firstName, lastName) => {
    try {
      set({ loading: true });

      // Gọi API
      await authService.signUp(username, password, email, firstName, lastName);

      toast.success("Đăng ký thành công! Bạn sẽ được chuyển sang trang đăng nhập.");
    } catch (error) {
      console.error(error);
      toast.error("Đăng ký không thành công");
    } finally {
      set({ loading: false });
    }
  },

  /**
   * Sign in user
   * @param {string} username - Username
   * @param {string} password - Password
   */
  signIn: async (username, password) => {
    try {
      set({ loading: true });

      const { accessToken } = await authService.signIn(username, password);
      get().setAccessToken(accessToken);

      await get().fetchMe();

      toast.success("Chào mừng bạn quay lại với Moji 🎉");
    } catch (error) {
      console.error(error);
      toast.error("Đăng nhập không thành công!");
    } finally {
      set({ loading: false });
    }
  },

  /**
   * Sign out user
   */
  signOut: async () => {
    try {
      get().clearState();
      await authService.signOut();
      toast.success("Logout thành công!");
    } catch (error) {
      console.error(error);
      toast.error("Lỗi xảy ra khi logout. Hãy thử lại!");
    }
  },

  /**
   * Fetch current user info
   */
  fetchMe: async () => {
    try {
      set({ loading: true });
      const user = await authService.fetchMe();

      set({ user });
    } catch (error) {
      console.error(error);
      set({ user: null, accessToken: null });
      toast.error("Lỗi xảy ra khi lấy dữ liệu người dùng. Hãy thử lại!");
    } finally {
      set({ loading: false });
    }
  },

  /**
   * Refresh access token
   */
  refresh: async () => {
    try {
      set({ loading: true });
      const { user, fetchMe, setAccessToken } = get();
      const accessToken = await authService.refresh();

      setAccessToken(accessToken);

      if (!user) {
        await fetchMe();
      }
    } catch (error) {
      console.error(error);
      toast.error("Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại!");
      get().clearState();
    } finally {
      set({ loading: false });
    }
  },
}));
