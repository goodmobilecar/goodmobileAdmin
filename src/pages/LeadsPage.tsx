import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { format } from 'date-fns';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronDown,
  Download,
  Funnel,
  Info,
  Plus,
  Search,
  Settings2,
  X,
} from 'lucide-react';
import { exportLeads, getLead, getLeads, updateLead } from '../api/leads';
import { StatusBadge } from '../components/ui/Badge';
import type { DeviceType, Lead, LeadChannel } from '../types';

const channelLabels = {
  KARROT: '당근',
  META: '메타',
  GOOGLE: '구글',
  BOOKMARK: '북마크',
  ORGANIC: '일반 접속',
  ETC: '기타',
} as const;

const statusLabels = {
  ALL: '전체',
  NEW: '신규',
  CONTACTED: '상담 중',
  CONVERTED: '계약 완료',
  REJECTED: '이탈',
} as const;

const inquiryTypeLabels = {
  ALL: '문의내역',
  FORM: '문의폼',
  CALL: '전화',
} as const;

type InquiryType = 'ALL' | 'FORM' | 'CALL';
type SortKey = 'id' | 'createdDate' | 'createdTime' | 'customerName' | 'phone';
type SortDirection = 'asc' | 'desc';
type ToolbarMenuType = 'inquiryType' | 'status' | 'pageSize' | null;
type HeaderMenuType = 'inquiryType' | 'status' | 'deviceType' | 'channel' | null;

export function LeadsPage() {
  const queryClient = useQueryClient();
  const [query, setQuery] = useState('');
  const [inquiryType, setInquiryType] = useState<InquiryType>('ALL');
  const [status, setStatus] = useState<'ALL' | Lead['status']>('ALL');
  const [deviceFilter, setDeviceFilter] = useState<'ALL' | DeviceType>('ALL');
  const [channelFilter, setChannelFilter] = useState<'ALL' | LeadChannel>('ALL');
  const [pageSize, setPageSize] = useState<20 | 30 | 100>(20);
  const [page, setPage] = useState(1);
  const [selectedLeadId, setSelectedLeadId] = useState<number | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [toolbarMenu, setToolbarMenu] = useState<ToolbarMenuType>(null);
  const [headerMenu, setHeaderMenu] = useState<HeaderMenuType>(null);
  const [draftStatus, setDraftStatus] = useState<Lead['status']>('NEW');
  const [draftMemo, setDraftMemo] = useState('');
  const [sort, setSort] = useState<{ key: SortKey; direction: SortDirection }>({
    key: 'id',
    direction: 'desc',
  });

  const { data: listResponse, isLoading, isError, error } = useQuery({
    queryKey: ['admin-leads', page, pageSize, query, status, channelFilter],
    queryFn: () =>
      getLeads({
        page: page - 1,
        size: pageSize,
        search: query || undefined,
        status: status === 'ALL' ? undefined : status,
        channel: channelFilter === 'ALL' ? undefined : channelFilter,
      }),
  });

  const serverLeads = listResponse?.content ?? [];

  const filteredLeads = useMemo(() => {
    const lowered = query.trim().toLowerCase();

    const searched = serverLeads.filter((lead) => {
      const matchesQuery =
        !lowered ||
        [lead.customerName, lead.phone, lead.carModel].some((value) =>
          value.toLowerCase().includes(lowered),
        );
      const matchesType = inquiryType === 'ALL' || lead.inquiryType === inquiryType;
      const matchesStatus = status === 'ALL' || lead.status === status;
      const matchesDevice = deviceFilter === 'ALL' || lead.deviceType === deviceFilter;
      const matchesChannel = channelFilter === 'ALL' || lead.channel === channelFilter;
      return matchesQuery && matchesType && matchesStatus && matchesDevice && matchesChannel;
    });

    return [...searched].sort((a, b) => {
      const dir = sort.direction === 'asc' ? 1 : -1;

      if (sort.key === 'id') {
        return (a.id - b.id) * dir;
      }

      if (sort.key === 'createdDate') {
        return (new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()) * dir;
      }

      if (sort.key === 'createdTime') {
        const aTime = format(new Date(a.createdAt), 'HHmm');
        const bTime = format(new Date(b.createdAt), 'HHmm');
        return aTime.localeCompare(bTime) * dir;
      }

      if (sort.key === 'customerName') {
        return a.customerName.localeCompare(b.customerName) * dir;
      }

      return a.phone.localeCompare(b.phone) * dir;
    });
  }, [channelFilter, deviceFilter, inquiryType, query, serverLeads, sort, status]);

  const totalPages = Math.max(1, listResponse?.totalPages ?? 1);
  const currentPage = Math.min(page, totalPages);
  const totalCount = listResponse?.totalElements ?? 0;

  const selectedLeadPreview = useMemo(
    () => filteredLeads.find((lead) => lead.id === selectedLeadId) ?? null,
    [filteredLeads, selectedLeadId],
  );

  const { data: selectedLeadDetail, isFetching: isLeadDetailLoading } = useQuery({
    queryKey: ['admin-lead-detail', selectedLeadId],
    queryFn: () => getLead(selectedLeadId as number),
    enabled: selectedLeadId !== null,
  });

  const selectedLead = selectedLeadDetail ?? selectedLeadPreview;

  useEffect(() => {
    if (!selectedLead) return;
    setDraftStatus(selectedLead.status);
    setDraftMemo(selectedLead.memo ?? '');
  }, [selectedLead]);

  const updateLeadMutation = useMutation({
    mutationFn: ({ id, nextStatus, nextMemo }: { id: number; nextStatus: Lead['status']; nextMemo: string }) =>
      updateLead(id, { status: nextStatus, memo: nextMemo }),
    onSuccess: (updatedLead) => {
      queryClient.invalidateQueries({ queryKey: ['admin-leads'] });
      queryClient.setQueryData(['admin-lead-detail', updatedLead.id], updatedLead);
      setDraftStatus(updatedLead.status);
      setDraftMemo(updatedLead.memo ?? '');
    },
  });

  const exportToExcel = async () => {
    const blob = await exportLeads({
      search: query || undefined,
      status: status === 'ALL' ? undefined : status,
      channel: channelFilter === 'ALL' ? undefined : channelFilter,
    });

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `goodmobilcar-inquiries-${format(new Date(), 'yyyyMMdd-HHmm')}.xlsx`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const toggleSort = (key: SortKey) => {
    setSort((prev) =>
      prev.key === key
        ? { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' }
        : { key, direction: 'desc' },
    );
  };

  const resetFilters = () => {
    setQuery('');
    setInquiryType('ALL');
    setStatus('ALL');
    setDeviceFilter('ALL');
    setChannelFilter('ALL');
    setPageSize(20);
    setPage(1);
    setToolbarMenu(null);
    setHeaderMenu(null);
  };

  const sortIcon = (key: SortKey) => {
    if (sort.key !== key) return <ArrowUpDown size={14} className="text-slate-300" />;
    return sort.direction === 'asc' ? (
      <ArrowUp size={14} className="text-slate-500" />
    ) : (
      <ArrowDown size={14} className="text-slate-500" />
    );
  };

  return (
    <>
      <section className="rounded-[20px] border border-line bg-white px-4 py-4 shadow-soft sm:rounded-[24px] sm:px-6 sm:py-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-[20px] font-semibold tracking-[-0.03em] text-ink sm:text-[22px]">문의 내역 목록</h2>
            <Info size={18} className="text-slate-400" />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex h-[48px] items-center rounded-[16px] border border-line px-6 text-[16px] font-semibold text-ink sm:h-[56px] sm:rounded-[18px] sm:px-10 sm:text-[18px]">
              총 {totalCount}개
            </div>
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="inline-flex h-[48px] items-center gap-2 rounded-[16px] border border-line px-5 text-[15px] font-semibold text-ink transition hover:bg-slate-50 sm:h-[56px] sm:rounded-[18px] sm:px-8 sm:text-[18px]"
            >
              <Plus size={20} />
              문의내역 추가
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 lg:mt-6 lg:flex-row lg:items-center lg:gap-4">
          <label className="relative min-w-0 flex-1">
            <Search
              className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
              size={22}
            />
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              placeholder="검색어를 입력해주세요."
              className="h-[50px] w-full rounded-[14px] border border-line bg-white pl-[54px] pr-12 text-[15px] text-ink outline-none placeholder:text-slate-400 sm:h-[54px] sm:rounded-[16px] sm:pl-[60px] sm:text-[16px]"
            />
            {query ? (
              <button
                onClick={() => {
                  setQuery('');
                  setPage(1);
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                aria-label="검색어 삭제"
              >
                <X size={18} />
              </button>
            ) : null}
          </label>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <ToolbarMenu
              width="w-[136px]"
              label={inquiryTypeLabels[inquiryType]}
              open={toolbarMenu === 'inquiryType'}
              onToggle={() => {
                setHeaderMenu(null);
                setToolbarMenu((prev) => (prev === 'inquiryType' ? null : 'inquiryType'));
              }}
            >
              {[
                ['ALL', '문의내역'],
                ['FORM', '문의폼'],
                ['CALL', '전화'],
              ].map(([value, label]) => (
                <ToolbarOption
                  key={value}
                  label={label}
                  active={inquiryType === value}
                  onClick={() => {
                    setInquiryType(value as InquiryType);
                    setPage(1);
                    setToolbarMenu(null);
                  }}
                />
              ))}
            </ToolbarMenu>

            <ToolbarMenu
              width="w-[116px]"
              label={statusLabels[status]}
              open={toolbarMenu === 'status'}
              onToggle={() => {
                setHeaderMenu(null);
                setToolbarMenu((prev) => (prev === 'status' ? null : 'status'));
              }}
            >
              {Object.entries(statusLabels).map(([value, label]) => (
                <ToolbarOption
                  key={value}
                  label={label}
                  active={status === value}
                  onClick={() => {
                    setStatus(value as 'ALL' | Lead['status']);
                    setPage(1);
                    setToolbarMenu(null);
                  }}
                />
              ))}
            </ToolbarMenu>

            <ToolbarMenu
              width="w-[116px]"
              label={`${pageSize}개씩`}
              open={toolbarMenu === 'pageSize'}
              onToggle={() => {
                setHeaderMenu(null);
                setToolbarMenu((prev) => (prev === 'pageSize' ? null : 'pageSize'));
              }}
            >
              {[20, 30, 100].map((value) => (
                <ToolbarOption
                  key={value}
                  label={`${value}개씩`}
                  active={pageSize === value}
                  onClick={() => {
                    setPageSize(value as 20 | 30 | 100);
                    setPage(1);
                    setToolbarMenu(null);
                  }}
                />
              ))}
            </ToolbarMenu>

            <button
              onClick={exportToExcel}
              className="flex h-[42px] w-[42px] items-center justify-center rounded-[14px] border border-line text-emerald-600 transition hover:bg-emerald-50"
              aria-label="엑셀 다운로드"
            >
              <Download size={17} />
            </button>

            <button
              onClick={() => setIsColumnModalOpen(true)}
              className="flex h-[42px] w-[42px] items-center justify-center rounded-[14px] border border-line text-slate-500 transition hover:bg-slate-50"
              aria-label="표시 항목 설정"
            >
              <Settings2 size={17} />
            </button>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-[18px] border border-line">
          <div className="overflow-x-auto">
            <table className="min-w-[1140px] w-full bg-white">
              <thead className="border-b border-line bg-slate-50/70">
                <tr className="text-left text-[14px] font-semibold text-slate-600">
                  <HeaderSortCell
                    label="순번"
                    widthClass="w-[92px]"
                    icon={sortIcon('id')}
                    onClick={() => toggleSort('id')}
                  />
                  <HeaderSortCell
                    label="문의일자"
                    widthClass="w-[148px]"
                    icon={sortIcon('createdDate')}
                    onClick={() => toggleSort('createdDate')}
                  />
                  <HeaderSortCell
                    label="문의시간"
                    widthClass="w-[126px]"
                    icon={sortIcon('createdTime')}
                    onClick={() => toggleSort('createdTime')}
                  />
                  <HeaderFilterCell
                    label="문의타입"
                    widthClass="w-[132px]"
                    open={headerMenu === 'inquiryType'}
                    onToggle={() => {
                      setToolbarMenu(null);
                      setHeaderMenu((prev) => (prev === 'inquiryType' ? null : 'inquiryType'));
                    }}
                  >
                    {[
                      ['ALL', '전체'],
                      ['FORM', '문의폼'],
                      ['CALL', '전화'],
                    ].map(([value, label]) => (
                      <HeaderOption
                        key={value}
                        label={label}
                        active={inquiryType === value}
                        onClick={() => {
                          setInquiryType(value as InquiryType);
                          setPage(1);
                          setHeaderMenu(null);
                        }}
                      />
                    ))}
                  </HeaderFilterCell>
                  <HeaderSortCell
                    label="성함"
                    widthClass="w-[132px]"
                    icon={sortIcon('customerName')}
                    onClick={() => toggleSort('customerName')}
                  />
                  <HeaderSortCell
                    label="전화번호"
                    widthClass="w-[188px]"
                    icon={sortIcon('phone')}
                    onClick={() => toggleSort('phone')}
                  />
                  <HeaderFilterCell
                    label="상태"
                    widthClass="w-[132px]"
                    open={headerMenu === 'status'}
                    onToggle={() => {
                      setToolbarMenu(null);
                      setHeaderMenu((prev) => (prev === 'status' ? null : 'status'));
                    }}
                  >
                    {Object.entries(statusLabels).map(([value, label]) => (
                      <HeaderOption
                        key={value}
                        label={label}
                        active={status === value}
                        onClick={() => {
                          setStatus(value as 'ALL' | Lead['status']);
                          setPage(1);
                          setHeaderMenu(null);
                        }}
                      />
                    ))}
                  </HeaderFilterCell>
                  <HeaderFilterCell
                    label="기기"
                    widthClass="w-[110px]"
                    open={headerMenu === 'deviceType'}
                    onToggle={() => {
                      setToolbarMenu(null);
                      setHeaderMenu((prev) => (prev === 'deviceType' ? null : 'deviceType'));
                    }}
                  >
                    {[
                      ['ALL', '전체'],
                      ['PC', 'PC'],
                      ['MOBILE', '모바일'],
                      ['TABLET', '태블릿'],
                    ].map(([value, label]) => (
                      <HeaderOption
                        key={value}
                        label={label}
                        active={deviceFilter === value}
                        onClick={() => {
                          setDeviceFilter(value as 'ALL' | DeviceType);
                          setPage(1);
                          setHeaderMenu(null);
                        }}
                      />
                    ))}
                  </HeaderFilterCell>
                  <HeaderFilterCell
                    label="매체"
                    widthClass="w-[124px]"
                    open={headerMenu === 'channel'}
                    onToggle={() => {
                      setToolbarMenu(null);
                      setHeaderMenu((prev) => (prev === 'channel' ? null : 'channel'));
                    }}
                  >
                    {[
                      ['ALL', '전체'],
                      ['KARROT', '당근'],
                      ['META', '메타'],
                      ['GOOGLE', '구글'],
                      ['ETC', '기타'],
                    ].map(([value, label]) => (
                      <HeaderOption
                        key={value}
                        label={label}
                        active={channelFilter === value}
                        onClick={() => {
                          setChannelFilter(value as 'ALL' | LeadChannel);
                          setPage(1);
                          setHeaderMenu(null);
                        }}
                      />
                    ))}
                  </HeaderFilterCell>
                  <HeaderLabelCell label="IP 주소" widthClass="w-[170px]" />
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((lead) => (
                  <tr
                    key={lead.id}
                    onClick={() => setSelectedLeadId(lead.id)}
                    className="cursor-pointer border-b border-line text-[15px] text-slate-700 transition last:border-b-0 hover:bg-slate-50"
                  >
                    <td className="px-5 py-4 font-semibold text-ink">{lead.id}</td>
                    <td className="whitespace-nowrap px-5 py-4">{format(new Date(lead.createdAt), 'yyyy-MM-dd')}</td>
                    <td className="whitespace-nowrap px-5 py-4">{format(new Date(lead.createdAt), 'HH:mm')}</td>
                    <td className="whitespace-nowrap px-5 py-4">
                      {lead.inquiryType === 'FORM' ? '문의폼' : '전화'}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">{lead.customerName}</td>
                    <td className="whitespace-nowrap px-5 py-4">{lead.phone}</td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <StatusBadge status={lead.status} />
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">{lead.deviceType === 'MOBILE' ? '모바일' : lead.deviceType}</td>
                    <td className="whitespace-nowrap px-5 py-4">{channelLabels[lead.channel]}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-slate-500">{lead.ipAddress}</td>
                  </tr>
                ))}
                {!isLoading && filteredLeads.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="px-5 py-16 text-center text-[15px] text-slate-500">
                      조건에 맞는 문의가 없습니다.
                    </td>
                  </tr>
                ) : null}
                {isLoading ? (
                  <tr>
                    <td colSpan={10} className="px-5 py-16 text-center text-[15px] text-slate-500">
                      문의 내역을 불러오는 중입니다.
                    </td>
                  </tr>
                ) : null}
                {isError ? (
                  <tr>
                    <td colSpan={10} className="px-5 py-16 text-center text-[15px] text-rose-500">
                      {error instanceof Error ? error.message : '문의 내역을 불러오지 못했습니다.'}
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <button
            onClick={resetFilters}
            className="inline-flex h-[40px] items-center rounded-[12px] border border-line px-4 text-[14px] font-medium text-slate-600 transition hover:bg-slate-50"
          >
            필터 초기화
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="rounded-[12px] border border-line px-3 py-2 text-[14px] text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              이전
            </button>
            <div className="rounded-[12px] bg-slate-100 px-3 py-2 text-[14px] font-medium text-slate-700">
              {currentPage} / {totalPages}
            </div>
            <button
              onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="rounded-[12px] border border-line px-3 py-2 text-[14px] text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              다음
            </button>
          </div>
        </div>
      </section>

      {selectedLeadId ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/28 p-6">
          <button className="absolute inset-0 cursor-default" onClick={() => setSelectedLeadId(null)} />
          <div className="relative max-h-[90vh] w-full max-w-[620px] overflow-y-auto rounded-[28px] border border-line bg-white p-6 shadow-[0_32px_80px_rgba(15,23,42,0.2)]">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-[24px] font-semibold tracking-[-0.03em] text-ink">문의 상세</h2>
                <p className="mt-1 text-[14px] text-slate-500">선택한 문의의 핵심 정보와 상태를 바로 갱신합니다.</p>
              </div>
              <button
                onClick={() => setSelectedLeadId(null)}
                className="flex h-10 w-10 items-center justify-center rounded-[16px] border border-line text-slate-500"
              >
                <X size={18} />
              </button>
            </div>

            {!selectedLead ? (
              <div className="py-10 text-center text-[15px] text-slate-500">
                {isLeadDetailLoading ? '문의 상세를 불러오는 중입니다.' : '문의 정보를 불러오지 못했습니다.'}
              </div>
            ) : (
            <div className="space-y-4 text-sm">
              <div className="rounded-[20px] border border-line bg-slate-50 px-4 py-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[18px] font-semibold text-ink">{selectedLead.customerName}</p>
                    <p className="mt-1 text-[13px] text-slate-400">{selectedLead.phone}</p>
                  </div>
                  <StatusBadge status={selectedLead.status} />
                </div>
                <div className="mt-4 space-y-2.5">
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">접수일시</span>
                    <span className="font-medium text-ink">
                      {format(new Date(selectedLead.createdAt), 'yyyy-MM-dd HH:mm')}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">담당자</span>
                    <span className="font-medium text-ink">{selectedLead.assigneeName}</span>
                  </div>
                </div>
              </div>

              <div className="rounded-[20px] border border-line bg-slate-50 px-4 py-4">
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-slate-400">문의 정보</p>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <InfoItem label="차량" value={selectedLead.carModel} />
                  <InfoItem label="기간" value={`${selectedLead.leasePeriod}개월`} />
                  <InfoItem
                    label="소득형태"
                    value={
                      selectedLead.incomeType === 'INDIVIDUAL'
                        ? '개인 고객'
                        : selectedLead.incomeType === 'SOLE_PROPRIETOR'
                          ? '개인 사업자'
                          : '법인 사업자'
                    }
                  />
                  <InfoItem label="유입 매체" value={channelLabels[selectedLead.channel]} />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-600">상태</label>
                <select
                  value={draftStatus}
                  onChange={(event) => setDraftStatus(event.target.value as Lead['status'])}
                  className="h-11 w-full rounded-[16px] border border-line bg-white px-4"
                >
                  <option value="NEW">신규</option>
                  <option value="CONTACTED">상담 중</option>
                  <option value="CONVERTED">계약 완료</option>
                  <option value="REJECTED">이탈</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-600">메모</label>
                <textarea
                  value={draftMemo}
                  onChange={(event) => setDraftMemo(event.target.value)}
                  rows={6}
                  className="w-full rounded-[16px] border border-line bg-white px-4 py-3"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    setDraftStatus(selectedLead.status);
                    setDraftMemo(selectedLead.memo ?? '');
                  }}
                  className="rounded-[16px] border border-line bg-white px-4 py-3 font-semibold text-slate-700"
                >
                  초기화
                </button>
                <button
                  onClick={() =>
                    updateLeadMutation.mutate({
                      id: selectedLead.id,
                      nextStatus: draftStatus,
                      nextMemo: draftMemo,
                    })
                  }
                  disabled={updateLeadMutation.isPending}
                  className="rounded-[16px] bg-slate-900 px-4 py-3 font-semibold text-white disabled:opacity-60"
                >
                  {updateLeadMutation.isPending ? '저장 중...' : '변경사항 저장'}
                </button>
              </div>
              {updateLeadMutation.isError ? (
                <p className="text-sm text-rose-500">
                  {updateLeadMutation.error instanceof Error
                    ? updateLeadMutation.error.message
                    : '상태 변경에 실패했습니다.'}
                </p>
              ) : null}
              {updateLeadMutation.isSuccess ? (
                <p className="text-sm text-emerald-600">변경사항을 저장했습니다.</p>
              ) : null}
            </div>
            )}
          </div>
        </div>
      ) : null}

      {isCreateModalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/28 p-6">
          <button className="absolute inset-0 cursor-default" onClick={() => setIsCreateModalOpen(false)} />
          <div className="relative w-full max-w-[560px] rounded-[28px] border border-line bg-white p-6 shadow-[0_32px_80px_rgba(15,23,42,0.2)]">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-[24px] font-semibold tracking-[-0.03em] text-ink">문의내역 추가</h2>
                <p className="mt-1 text-[14px] text-slate-500">운영 테스트용 문의를 직접 등록할 수 있습니다.</p>
              </div>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-[16px] border border-line text-slate-500"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-600">고객명</span>
                <input className="h-11 w-full rounded-[16px] border border-line px-4" defaultValue="김OO" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-600">연락처</span>
                <input className="h-11 w-full rounded-[16px] border border-line px-4" defaultValue="010-0000-0000" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-600">차량</span>
                <input className="h-11 w-full rounded-[16px] border border-line px-4" defaultValue="쏘렌토" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-600">기간</span>
                <select className="h-11 w-full rounded-[16px] border border-line px-4">
                  <option>24개월</option>
                  <option>36개월</option>
                  <option>48개월</option>
                  <option>60개월</option>
                </select>
              </label>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="rounded-[16px] border border-line bg-white px-4 py-3 font-semibold text-slate-700"
              >
                취소
              </button>
              <button className="rounded-[16px] bg-slate-900 px-4 py-3 font-semibold text-white">추가</button>
            </div>
          </div>
        </div>
      ) : null}

      {isColumnModalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/28 p-6">
          <button className="absolute inset-0 cursor-default" onClick={() => setIsColumnModalOpen(false)} />
          <div className="relative w-full max-w-[420px] rounded-[28px] border border-line bg-white p-6 shadow-[0_32px_80px_rgba(15,23,42,0.2)]">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-[22px] font-semibold tracking-[-0.03em] text-ink">표시 항목 설정</h2>
                <p className="mt-1 text-[14px] text-slate-500">이 화면은 테이블 구성을 고정해 두었습니다.</p>
              </div>
              <button
                onClick={() => setIsColumnModalOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-[16px] border border-line text-slate-500"
              >
                <X size={18} />
              </button>
            </div>
            <button
              onClick={() => setIsColumnModalOpen(false)}
              className="w-full rounded-[16px] bg-slate-900 px-4 py-3 font-semibold text-white"
            >
              완료
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}

function ToolbarMenu({
  width,
  label,
  open,
  onToggle,
  children,
}: {
  width: string;
  label: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className={`relative ${width}`}>
      <button
        onClick={onToggle}
        className={`flex h-[48px] w-full items-center justify-between rounded-[14px] border bg-white px-5 text-[16px] font-medium transition ${
          open ? 'border-[#1f66d1] text-ink shadow-[0_0_0_1px_rgba(31,102,209,0.12)]' : 'border-line text-slate-700'
        }`}
      >
        <span>{label}</span>
        <ChevronDown size={18} className={`text-slate-500 transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open ? (
        <div className="absolute left-0 top-[56px] z-30 min-w-[148px] rounded-[16px] border border-line bg-white p-2 shadow-[0_18px_40px_rgba(15,23,42,0.14)]">
          {children}
        </div>
      ) : null}
    </div>
  );
}

function ToolbarOption({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full whitespace-nowrap rounded-[12px] px-4 py-3 text-left text-[16px] font-medium transition ${
        active ? 'bg-slate-100 text-ink' : 'text-slate-700 hover:bg-slate-50'
      }`}
    >
      {label}
    </button>
  );
}

function HeaderLabelCell({ label, widthClass }: { label: string; widthClass: string }) {
  return (
    <th className={`border-r border-line px-5 py-5 last:border-r-0 ${widthClass}`}>
      <span className="whitespace-nowrap">{label}</span>
    </th>
  );
}

function HeaderSortCell({
  label,
  widthClass,
  icon,
  onClick,
}: {
  label: string;
  widthClass: string;
  icon: ReactNode;
  onClick: () => void;
}) {
  return (
    <th className={`border-r border-line px-5 py-5 last:border-r-0 ${widthClass}`}>
      <button onClick={onClick} className="flex items-center gap-2 whitespace-nowrap text-[14px] font-semibold text-slate-600">
        <span>{label}</span>
        {icon}
      </button>
    </th>
  );
}

function HeaderFilterCell({
  label,
  widthClass,
  open,
  onToggle,
  children,
}: {
  label: string;
  widthClass: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <th className={`relative border-r border-line px-5 py-5 last:border-r-0 ${widthClass}`}>
      <button onClick={onToggle} className="flex items-center gap-2 whitespace-nowrap text-[14px] font-semibold text-slate-600">
        <span>{label}</span>
        <Funnel size={14} className={open ? 'text-[#1f66d1]' : 'text-slate-400'} />
      </button>
      {open ? (
        <div className="absolute left-4 top-[54px] z-20 min-w-[160px] rounded-[16px] border border-line bg-white p-2 shadow-[0_18px_40px_rgba(15,23,42,0.14)]">
          {children}
        </div>
      ) : null}
    </th>
  );
}

function HeaderOption({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full whitespace-nowrap rounded-[12px] px-4 py-3 text-left text-[15px] font-medium transition ${
        active ? 'bg-slate-100 text-ink' : 'text-slate-700 hover:bg-slate-50'
      }`}
    >
      {label}
    </button>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[16px] border border-white bg-white px-3.5 py-3">
      <p className="text-[11px] uppercase tracking-[0.06em] text-slate-400">{label}</p>
      <p className="mt-1.5 whitespace-nowrap text-[14px] font-medium text-ink">{value}</p>
    </div>
  );
}
