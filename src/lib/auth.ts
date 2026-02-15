import { storage } from './storage';

// Demo-only auth API.
// Keeps the same method names used by AuthContext, but stores everything in localStorage.

class DemoAuthApi {
  async getCurrentUser() {
    // Map demo User -> shape expected by AuthContext
    const u = storage.getUser();
    if (!u) return null;
    return {
      id: u.id,
      email: `${u.username}@demo.local`,
      name: u.username,
      role: u.role,
      last_login: u.lastLogin,
    };
  }

  async login() {
    // App itself uses its own /login page with storage.login().
    // This method is kept only for compatibility.
    return;
  }

  async logout() {
    storage.logout();
    return;
  }
}

export const authApi = new DemoAuthApi();
