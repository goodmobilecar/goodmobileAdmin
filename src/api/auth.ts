import { apiRequest } from './client';
import type { AdminUser } from '../types';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  admin: AdminUser;
}

export function login(request: LoginRequest) {
  return apiRequest<LoginResponse>('/api/admin/auth/login', {
    method: 'POST',
    body: JSON.stringify(request),
  });
}

export function refreshToken() {
  return apiRequest<{ accessToken: string }>('/api/admin/auth/refresh', {
    method: 'POST',
  });
}

export function logout() {
  return apiRequest<{ success: boolean }>('/api/admin/auth/logout', {
    method: 'POST',
  });
}
