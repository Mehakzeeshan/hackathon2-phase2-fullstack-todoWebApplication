// Mock auth client implementation for development
// In a real application, this would connect to the Better Auth client

export const authClient = {
  signIn: {
    email: async (credentials: { email: string; password: string; callbackURL?: string }) => {
      // Placeholder implementation for email sign-in
      // In a real app, this would call the actual Better Auth API
      try {
        console.log('Attempting sign in with email:', credentials.email);
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Mock successful response
        return {
          error: null,
          data: { 
            user: { email: credentials.email }, 
            session: { 
              user: { email: credentials.email },
              token: 'mock-jwt-token-' + Date.now()
            } 
          }
        };
      } catch (error) {
        return {
          error: { message: 'Invalid email or password' },
          data: null
        };
      }
    }
  },
  signUp: {
    email: async (credentials: { email: string; password: string; callbackURL?: string }) => {
      // Placeholder implementation for email sign-up
      // In a real app, this would call the actual Better Auth API
      try {
        console.log('Attempting sign up with email:', credentials.email);
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Mock successful response
        return {
          error: null,
          data: { 
            user: { email: credentials.email }, 
            session: { 
              user: { email: credentials.email },
              token: 'mock-jwt-token-' + Date.now()
            } 
          }
        };
      } catch (error) {
        return {
          error: { message: 'Sign up failed' },
          data: null
        };
      }
    }
  },
  getSession: async () => {
    // Placeholder implementation for getting session
    // In a real app, this would call the actual Better Auth API
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Check if user is logged in by checking local storage
      if (typeof window !== 'undefined') {
        const mockSession = localStorage.getItem('mock-session');
        if (mockSession) {
          return {
            session: JSON.parse(mockSession),
            error: null
          };
        }
      }
      
      // Return null session if not authenticated
      return {
        session: null,
        error: null
      };
    } catch (error) {
      return {
        session: null,
        error: { message: 'Failed to get session' }
      };
    }
  }
};