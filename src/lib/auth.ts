// Auth utilities for client-side
export interface User {
  id: string
  username: string
  nis: string
  role: 'admin' | 'teacher' | 'student'
  name: string
  email: string
  is_active: boolean
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
}

// Get auth token from cookies
export function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null
  
  const cookies = document.cookie.split(';')
  const authCookie = cookies.find(cookie => cookie.trim().startsWith('auth-token='))
  
  if (authCookie) {
    return authCookie.split('=')[1]
  }
  
  return null
}

// Parse auth token to get user data
export function getUserFromToken(): User | null {
  const token = getAuthToken()
  if (!token) return null
  
  try {
    return JSON.parse(decodeURIComponent(token))
  } catch {
    return null
  }
}

// Check if user is authenticated
export function isAuthenticated(): boolean {
  return getUserFromToken() !== null
}

// Check user role
export function hasRole(role: 'admin' | 'teacher' | 'student'): boolean {
  const user = getUserFromToken()
  return user?.role === role
}

// Check if user is admin
export function isAdmin(): boolean {
  return hasRole('admin')
}

// Check if user is teacher
export function isTeacher(): boolean {
  return hasRole('teacher')
}

// Check if user is student
export function isStudent(): boolean {
  return hasRole('student')
}

// Redirect based on role
export function getRedirectPath(role: string): string {
  switch (role) {
    case 'admin':
      return '/admin/dashboard'
    case 'teacher':
      return '/teacher/dashboard'
    case 'student':
      return '/student/dashboard'
    default:
      return '/dashboard'
  }
}

// Logout function
export async function logout(): Promise<void> {
  try {
    await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'include'
    })
    
    // Redirect to login page
    window.location.href = '/'
  } catch (error) {
    console.error('Logout error:', error)
    // Force redirect even if API call fails
    window.location.href = '/'
  }
}