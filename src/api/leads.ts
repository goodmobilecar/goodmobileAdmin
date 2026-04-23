import type { DeviceType, IncomeType, Lead, LeadChannel, LeadStatus } from '../types';
import { apiDownload, apiRequest, buildQuery } from './client';

export interface LeadListParams {
  page?: number;
  size?: number;
  dateFrom?: string;
  dateTo?: string;
  channel?: string;
  status?: LeadStatus;
  assigneeId?: number;
  search?: string;
  includeDeleted?: boolean;
  sortBy?: string;
  sortOrder?: 'ASC' | 'DESC';
}

interface RawLead {
  id: number;
  createdAt: string;
  inquiryType?: 'FORM' | 'CALL';
  customerName: string;
  phone: string;
  carModel: string;
  leasePeriod: number;
  incomeType?: string;
  channel?: string;
  deviceType?: string;
  ipAddress?: string;
  status: LeadStatus;
  assigneeId?: number;
  assigneeName?: string;
  memo?: string;
}

interface RawLeadListResponse {
  leads: RawLead[];
  total: number;
  page: number;
  size: number;
}

export interface LeadListResponse {
  content: Lead[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface UpdateLeadRequest {
  status?: LeadStatus;
  memo?: string;
}

const validChannels: LeadChannel[] = ['KARROT', 'META', 'GOOGLE', 'BOOKMARK', 'ORGANIC', 'ETC'];
const validDeviceTypes: DeviceType[] = ['MOBILE', 'PC', 'TABLET'];
const validIncomeTypes: IncomeType[] = ['INDIVIDUAL', 'SOLE_PROPRIETOR', 'CORPORATE'];

function normalizeChannel(channel?: string): LeadChannel {
  return validChannels.includes(channel as LeadChannel) ? (channel as LeadChannel) : 'ETC';
}

function normalizeDeviceType(deviceType?: string): DeviceType {
  return validDeviceTypes.includes(deviceType as DeviceType) ? (deviceType as DeviceType) : 'PC';
}

function normalizeIncomeType(incomeType?: string): IncomeType {
  return validIncomeTypes.includes(incomeType as IncomeType)
    ? (incomeType as IncomeType)
    : 'INDIVIDUAL';
}

function normalizeLead(raw: RawLead): Lead {
  return {
    id: raw.id,
    createdAt: raw.createdAt,
    inquiryType: raw.inquiryType ?? 'FORM',
    customerName: raw.customerName,
    phone: raw.phone,
    carModel: raw.carModel,
    leasePeriod: raw.leasePeriod,
    incomeType: normalizeIncomeType(raw.incomeType),
    channel: normalizeChannel(raw.channel),
    deviceType: normalizeDeviceType(raw.deviceType),
    ipAddress: raw.ipAddress ?? '-',
    status: raw.status,
    assigneeName: raw.assigneeName ?? (raw.assigneeId ? `담당자 #${raw.assigneeId}` : '미배정'),
    memo: raw.memo ?? '',
  };
}

export async function getLeads(params: LeadListParams = {}): Promise<LeadListResponse> {
  const response = await apiRequest<RawLeadListResponse>(`/api/admin/leads${buildQuery(params)}`);

  return {
    content: response.leads.map(normalizeLead),
    page: response.page,
    size: response.size,
    totalElements: response.total,
    totalPages: Math.max(1, Math.ceil(response.total / Math.max(1, response.size))),
  };
}

export async function getLead(id: number): Promise<Lead> {
  const response = await apiRequest<RawLead>(`/api/admin/leads/${id}`);
  return normalizeLead(response);
}

export async function updateLead(id: number, request: UpdateLeadRequest): Promise<Lead> {
  const response = await apiRequest<RawLead>(`/api/admin/leads/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(request),
  });

  return normalizeLead({
    ...response,
    memo: request.memo ?? response.memo,
    status: request.status ?? response.status,
  });
}

export function deleteLead(id: number) {
  return apiRequest<{ success: boolean }>(`/api/admin/leads/${id}`, {
    method: 'DELETE',
  });
}

export function exportLeads(
  params: Omit<LeadListParams, 'page' | 'size' | 'sortBy' | 'sortOrder' | 'assigneeId' | 'includeDeleted'> = {},
) {
  return apiDownload(`/api/admin/leads/export${buildQuery(params)}`);
}
