# Environment Variables for Vercel Deployment

When deploying this Next.js application to Vercel, you'll need to configure the following environment variables:

## Required Environment Variables

### NEXT_PUBLIC_API_BASE_URL
- **Description**: The base URL for your backend API
- **Example**: `https://your-backend-api.vercel.app/api/v1` or `http://localhost:8000/api/v1` for local development
- **Purpose**: Used by the frontend to communicate with your backend API

### NEXT_PUBLIC_BETTER_AUTH_URL
- **Description**: The URL for your authentication service
- **Example**: `https://your-auth-service.vercel.app` or `http://localhost:8000` for local development
- **Purpose**: Used by the authentication service to handle user authentication

## Setting Up Environment Variables in Vercel

1. Go to your Vercel dashboard
2. Select your project
3. Navigate to Settings → Environment Variables
4. Add the variables listed above with appropriate values

## Notes

- Both variables have default fallback values in `next.config.js` pointing to localhost, which will work for local development but need to be updated for production deployments.
- The `NEXT_PUBLIC_` prefix is required for these variables to be accessible in the client-side code.
- Make sure your backend API (located in the `/backend` directory of this project) is deployed and accessible at the specified URL.