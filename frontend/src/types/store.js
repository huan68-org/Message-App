/**
 * @typedef {Object} User
 * @property {string} _id - User ID
 * @property {string} username - Username
 * @property {string} email - Email address
 * @property {string} firstName - First name
 * @property {string} lastName - Last name
 * @property {string} [avatar] - Avatar URL (optional)
 * @property {Date} createdAt - Account creation date
 * @property {Date} updatedAt - Last update date
 */

/**
 * @typedef {Object} AuthState
 * @property {string|null} accessToken - JWT access token
 * @property {User|null} user - Current user object
 * @property {boolean} loading - Loading state
 * 
 * @property {(accessToken: string) => void} setAccessToken - Set access token
 * @property {() => void} clearState - Clear all auth state
 * @property {(username: string, password: string, email: string, firstName: string, lastName: string) => Promise<void>} signUp - Sign up new user
 * @property {(username: string, password: string) => Promise<void>} signIn - Sign in user
 * @property {() => Promise<void>} signOut - Sign out user
 * @property {() => Promise<void>} fetchMe - Fetch current user info
 * @property {() => Promise<void>} refresh - Refresh access token
 */
