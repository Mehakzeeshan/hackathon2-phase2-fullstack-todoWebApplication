// Represents a single todo item with status and metadata.
export interface Todo {
  id: string;                    // Unique identifier for the todo
  title: string;                 // Title/description of the task (required)
  status: 'pending' | 'completed'; // Current status of the todo
  createdAt: Date;              // Timestamp when the todo was created
  updatedAt: Date;              // Timestamp when the todo was last updated
  userId: string;               // ID of the user who owns this todo
}

// Represents an authenticated user with associated todos.
export interface User {
  id: string;                   // Unique identifier for the user
  email: string;                // Email address (used for identification)
  name?: string;                // Optional display name
  createdAt: Date;              // Account creation timestamp
  todos: Todo[];                // Collection of user's todos
}

// Represents an active user authentication session.
export interface Session {
  id: string;                   // Unique identifier for the session
  userId: string;               // ID of the user associated with this session
  expiresAt: Date;              // Expiration timestamp for the session
  createdAt: Date;              // Session creation timestamp
}

// Used when creating or updating a todo:
export interface TodoRequest {
  title: string;                 // Title of the new todo (required)
  status?: 'pending' | 'completed'; // Status (defaults to 'pending')
}

// Used when returning todo data from API:
export interface TodoResponse extends Todo {
  // Includes all properties from Todo interface
}

// Used when returning multiple todos:
export interface TodoListResponse {
  todos: TodoResponse[];
  totalCount: number;
  completedCount: number;
  pendingCount: number;
}

// Standard format for API error responses:
export interface ErrorResponse {
  error: string;                 // Error message
  code: string;                  // Error code
  timestamp: Date;               // When the error occurred
}