import type { ReactNode } from 'react';

export type { ReactNode };

export interface User {
  id: number;
  username: string;
  email: string;
  createdAt: string;
}

export interface TodoItem {
  id: number;
  title: string;
  description: string;
  isCompleted: boolean;
  priority: number;
  dueDate: string;
  createdAt: string;
  updatedAt?: string;
  category?: string;
  userId: number;
}

export interface AuthRequest {
  username?: string;
  email?: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: User;
}

export interface TodosState {
  items: TodoItem[];
  loading: boolean;
  error?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error?: string;
}
