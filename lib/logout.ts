import { authClient } from "./auth";

export const logout = async () => {
  try {
    // In our mock implementation, we just clear the local storage
    if (typeof window !== 'undefined') {
      localStorage.removeItem('mock-session');
    }
  } catch (error) {
    console.error("Logout failed:", error);
    throw error;
  }
};