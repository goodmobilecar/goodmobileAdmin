import type { Member } from '../types';
import { apiRequest } from './client';

export interface CreateMemberRequest {
  name: string;
  title: string;
  phone: string;
  email: string;
  orderPriority?: number;
  isMustReceive?: boolean;
  isLive?: boolean;
}

export interface UpdateMemberRequest extends Partial<CreateMemberRequest> {}

export function getMembers() {
  return apiRequest<Member[]>('/api/admin/members');
}

export function createMember(request: CreateMemberRequest) {
  return apiRequest<Member>('/api/admin/members', {
    method: 'POST',
    body: JSON.stringify(request),
  });
}

export function updateMember(id: number, request: UpdateMemberRequest) {
  return apiRequest<Member>(`/api/admin/members/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(request),
  });
}

export function toggleMemberLive(id: number, isLive: boolean) {
  return apiRequest<Member>(`/api/admin/members/${id}/live`, {
    method: 'PATCH',
    body: JSON.stringify({ isLive }),
  });
}

export function updateMemberPriority(id: number, orderPriority: number) {
  return apiRequest<Member>(`/api/admin/members/${id}/priority`, {
    method: 'PATCH',
    body: JSON.stringify({ orderPriority }),
  });
}

export function deleteMember(id: number) {
  return apiRequest<{ success: boolean }>(`/api/admin/members/${id}`, {
    method: 'DELETE',
  });
}
