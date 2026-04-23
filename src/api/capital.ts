import type { CapitalPartner } from '../types';
import { apiRequest } from './client';

export interface CapitalPartnerRequest {
  name: string;
  logoUrl: string;
  displayOrder: number;
  isActive?: boolean;
}

export function getCapitalPartners() {
  return apiRequest<CapitalPartner[]>('/api/admin/capital-partners');
}

export function createCapitalPartner(request: CapitalPartnerRequest) {
  return apiRequest<CapitalPartner>('/api/admin/capital-partners', {
    method: 'POST',
    body: JSON.stringify(request),
  });
}

export function updateCapitalPartner(id: number, request: Partial<CapitalPartnerRequest>) {
  return apiRequest<CapitalPartner>(`/api/admin/capital-partners/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(request),
  });
}

export function deleteCapitalPartner(id: number) {
  return apiRequest<{ success: boolean }>(`/api/admin/capital-partners/${id}`, {
    method: 'DELETE',
  });
}
