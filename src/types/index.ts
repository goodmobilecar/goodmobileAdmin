export type AdminRole = 'SUPER_ADMIN' | 'ADMIN' | 'VIEWER';
export type LeadStatus = 'NEW' | 'CONTACTED' | 'CONVERTED' | 'REJECTED';
export type LeadChannel = 'KARROT' | 'META' | 'GOOGLE' | 'BOOKMARK' | 'ORGANIC' | 'ETC';
export type DeviceType = 'MOBILE' | 'PC' | 'TABLET';
export type IncomeType = 'INDIVIDUAL' | 'SOLE_PROPRIETOR' | 'CORPORATE';

export interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: AdminRole;
  title?: string;
}

export interface Lead {
  id: number;
  createdAt: string;
  inquiryType: 'FORM' | 'CALL';
  customerName: string;
  phone: string;
  carModel: string;
  leasePeriod: number;
  incomeType: IncomeType;
  channel: LeadChannel;
  deviceType: DeviceType;
  ipAddress: string;
  status: LeadStatus;
  assigneeName: string;
  memo: string;
}

export interface Member {
  id: number;
  name: string;
  title: string;
  phone: string;
  email: string;
  orderPriority: number;
  isMustReceive: boolean;
  isLive: boolean;
}

export interface CapitalPartner {
  id: number;
  name: string;
  logoUrl: string;
  displayOrder: number;
  isActive: boolean;
}

export interface DailyMetric {
  date: string;
  visitors: number;
  pageviews: number;
  conversions: number;
  karrot: number;
  meta: number;
  google: number;
}
