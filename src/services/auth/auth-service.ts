// src/services/auth/auth-service.ts
import { User } from "@/types";
import { CONFIG } from "@/lib/constants";
import { isValidEmail } from "@/lib/validation";

class AuthService {
  private static instance: AuthService;
  private currentUser: User | null = null;
  
  private constructor() {}
  
  public static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }
  
  // Check if we're in a browser environment
  private isBrowser(): boolean {
    return typeof window !== 'undefined';
  }
  
  // Get the current user
  getCurrentUser(): User | null {
    if (!this.currentUser && this.isBrowser()) {
      // Try to load from localStorage if not in memory
      const storedUser = localStorage.getItem(CONFIG.LOCAL_STORAGE_KEYS.JWT_TOKEN);
      if (storedUser) {
        // In a real implementation, we would decode the JWT and validate it
        // For now, we'll just return a basic user object
        try {
          const userData = JSON.parse(storedUser);
          this.currentUser = {
            id: userData.id || 'unknown',
            email: userData.email || 'unknown@example.com',
            authenticated: !!userData.token,
            token: userData.token
          };
        } catch (error) {
          console.error('Failed to parse stored user data:', error);
          this.logout();
        }
      }
    }
    return this.currentUser;
  }
  
  // Signup with name, email and password
  async signup(name: string, email: string, password: string): Promise<{ success: boolean; user?: User; error?: string }> {
    if (!name || name.trim().length === 0) {
      return { success: false, error: 'Name is required' };
    }

    if (!isValidEmail(email)) {
      return { success: false, error: 'Invalid email format' };
    }

    if (!password || password.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters' };
    }

    try {
      // In a real implementation, this would be an API call to your auth endpoint
      // For now, we'll simulate a successful signup
      const mockToken = `mock-jwt-token-${Date.now()}`;

      const user: User = {
        id: `user-${Date.now()}`,
        name: name.trim(),
        email,
        authenticated: true,
        token: mockToken
      };

      // Store the token in localStorage if in browser
      if (this.isBrowser()) {
        localStorage.setItem(CONFIG.LOCAL_STORAGE_KEYS.JWT_TOKEN, JSON.stringify({
          id: user.id,
          name: user.name,
          email: user.email,
          token: mockToken,
          expiry: Date.now() + (24 * 60 * 60 * 1000) // 24 hours from now
        }));
      }

      this.currentUser = user;

      return { success: true, user };
    } catch (error) {
      console.error('Signup error:', error);
      return { success: false, error: 'Signup failed. Please try again.' };
    }
  }

  // Login with email and password
  async login(email: string, password: string): Promise<{ success: boolean; user?: User; error?: string }> {
    if (!isValidEmail(email)) {
      return { success: false, error: 'Invalid email format' };
    }

    if (!password || password.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters' };
    }

    try {
      // In a real implementation, this would be an API call to your auth endpoint
      // For now, we'll simulate a successful login
      const mockToken = `mock-jwt-token-${Date.now()}`;

      const user: User = {
        id: `user-${Date.now()}`,
        email,
        authenticated: true,
        token: mockToken
      };

      // Store the token in localStorage if in browser
      if (this.isBrowser()) {
        localStorage.setItem(CONFIG.LOCAL_STORAGE_KEYS.JWT_TOKEN, JSON.stringify({
          id: user.id,
          email: user.email,
          token: mockToken,
          expiry: Date.now() + (24 * 60 * 60 * 1000) // 24 hours from now
        }));
      }

      this.currentUser = user;

      return { success: true, user };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Login failed. Please try again.' };
    }
  }
  
  // Logout the current user
  logout(): void {
    // Remove token from localStorage if in browser
    if (this.isBrowser()) {
      localStorage.removeItem(CONFIG.LOCAL_STORAGE_KEYS.JWT_TOKEN);
    }
    
    // Clear current user
    this.currentUser = null;
  }
  
  // Check if the user is authenticated
  isAuthenticated(): boolean {
    const user = this.getCurrentUser();
    return !!user?.authenticated;
  }
  
  // Get the JWT token if available
  getToken(): string | null {
    const user = this.getCurrentUser();
    return user?.token || null;
  }
  
  // Refresh the authentication token if needed
  async refreshToken(): Promise<boolean> {
    if (!this.isBrowser()) {
      return false;
    }
    
    const storedData = localStorage.getItem(CONFIG.LOCAL_STORAGE_KEYS.JWT_TOKEN);
    
    if (!storedData) {
      return false;
    }
    
    try {
      const parsedData = JSON.parse(storedData);
      
      // Check if token is expired
      if (parsedData.expiry && Date.now() >= parsedData.expiry) {
        // In a real implementation, we would make an API call to refresh the token
        // For now, we'll just return false to indicate the token needs to be refreshed
        return false;
      }
      
      // Token is still valid
      return true;
    } catch (error) {
      console.error('Error parsing stored token:', error);
      return false;
    }
  }
  
  // Validate the current session
  async validateSession(): Promise<boolean> {
    if (!this.isAuthenticated()) {
      return false;
    }
    
    // Check if token is still valid
    return await this.refreshToken();
  }
}

export const authService = AuthService.getInstance();