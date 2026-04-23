import { apiRequest, buildQuery } from './client';
import type { DailyMetric } from '../types';

export interface TodayStatsResponse {
  visitors: number;
  pageviews: number;
  conversions: number;
}

export interface ChannelStatsResponse {
  channel: string;
  count: number;
  ratio: number;
}

export function getTodayStats() {
  return apiRequest<TodayStatsResponse>('/api/admin/stats/today');
}

export function getDailyStats(dateFrom?: string, dateTo?: string) {
  return apiRequest<DailyMetric[]>(`/api/admin/stats/daily${buildQuery({ dateFrom, dateTo })}`);
}

export function getChannelStats(dateFrom?: string, dateTo?: string) {
  return apiRequest<ChannelStatsResponse[]>(`/api/admin/stats/channel${buildQuery({ dateFrom, dateTo })}`);
}
