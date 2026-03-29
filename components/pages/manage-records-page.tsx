"use client"

import { useState } from "react"
import { ChevronLeft, X } from "lucide-react"
import { TabletLayout } from "@/components/tablet-layout"

interface ManageRecordsPageProps {
  onBack: () => void
}

type RecordType = "all" | "leave" | "plan" | "start-time"

interface ManageRecord {
  id: number
  type: "leave" | "plan" | "start-time"
  title: string
  detail: string
  date: string
  status: "待生效" | "已生效" | "已撤销"
}

const initialRecords: ManageRecord[] = [
  {
    id: 1,
    type: "leave",
    title: "请假申请",
    detail: "请假 2 周（3/31 - 4/13），理由：学校放寒暑假",
    date: "2026-03-27 14:32:05",
    status: "待生效",
  },
  {
    id: 2,
    type: "plan",
    title: "学习计划变更",
    detail: "课程解锁时间从「周二 / 周五」调整为「周三 / 周六」",
    date: "2026-03-20 09:15:28",
    status: "待生效",
  },
  {
    id: 3,
    type: "start-time",
    title: "课程开始时间变更",
    detail: "课程开始时间从 2026/02/10 调整为 2026/02/17",
    date: "2026-03-15 20:08:44",
    status: "已生效",
  },
  {
    id: 4,
    type: "leave",
    title: "请假申请",
    detail: "请假 1 周（2/24 - 3/2），理由：孩子临时有事",
    date: "2026-02-22 11:45:12",
    status: "已生效",
  },
  {
    id: 5,
    type: "plan",
    title: "学习计划变更",
    detail: "课程解锁时间从「周一 / 周四」调整为「周二 / 周五」",
    date: "2026-02-10 16:22:37",
    status: "已生效",
  },
  {
    id: 6,
    type: "start-time",
    title: "课程开始时间变更",
    detail: "课程开始时间从 2026/01/20 调整为 2026/02/10",
    date: "2026-01-18 08:50:19",
    status: "已生效",
  },
  {
    id: 7,
    type: "leave",
    title: "请假申请",
    detail: "请假 3 周（1/13 - 2/2），理由：家长临时有事",
    date: "2026-01-10 10:12:33",
    status: "已撤销",
  },
]

const tabs: { key: RecordType; label: string }[] = [
  { key: "all", label: "全部" },
  { key: "leave", label: "请假记录" },
  { key: "plan", label: "计划变更" },
  { key: "start-time", label: "开始时间" },
]

const canRevoke = (status: ManageRecord["status"]) => status === "待生效"

function getTypeStyle(type: ManageRecord["type"]) {
  switch (type) {
    case "leave":
      return { bg: "bg-[#FFF5F0]", icon: (
        <svg className="w-[20px] h-[20px]" viewBox="0 0 24 24" fill="none" stroke="#F97316" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/><path d="m9 16 2 2 4-4"/></svg>
      )}
    case "plan":
      return { bg: "bg-[#EEF2FF]", icon: (
        <svg className="w-[20px] h-[20px]" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
      )}
    case "start-time":
      return { bg: "bg-[#ECFDF5]", icon: (
        <svg className="w-[20px] h-[20px]" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h5"/><circle cx="18" cy="18" r="4"/><path d="M18 16.5V18l1 1"/></svg>
      )}
  }
}

function getStatusStyle(status: ManageRecord["status"]) {
  switch (status) {
    case "待生效": return "bg-[#FEF3C7] text-[#D97706]"
    case "已生效": return "bg-[#DCFCE7] text-[#16A34A]"
    case "已撤销": return "bg-[#FEE2E2] text-[#EF4444]"
  }
}

export function ManageRecordsPage({ onBack }: ManageRecordsPageProps) {
  const [activeTab, setActiveTab] = useState<RecordType>("all")
  const [records, setRecords] = useState(initialRecords)
  const [revokeTarget, setRevokeTarget] = useState<number | null>(null)

  const filtered = activeTab === "all" ? records : records.filter(r => r.type === activeTab)

  const handleRevoke = (id: number) => {
    setRecords(prev => prev.map(r => r.id === id ? { ...r, status: "已撤销" as const } : r))
    setRevokeTarget(null)
  }

  return (
    <TabletLayout noBg>
      <div className="absolute inset-0 overflow-hidden" style={{ background: "linear-gradient(160deg, #B8B0E6 0%, #C5BEF0 25%, #D0C9F5 50%, #CBBEF2 75%, #D5CFF8 100%)" }} />

      <div className="relative z-10 h-full flex flex-col font-sans">
        <header className="flex items-center gap-4 px-8 pt-7 pb-4">
          <button
            type="button"
            aria-label="返回"
            onClick={onBack}
            className="w-[44px] h-[44px] rounded-full bg-white/20 backdrop-blur-sm border border-white/25 flex items-center justify-center hover:bg-white/30 transition-all duration-200 active:scale-95"
          >
            <ChevronLeft className="w-5 h-5 text-white" strokeWidth={2.5} />
          </button>
          <h1 className="text-[22px] font-black text-white tracking-tight">管理记录</h1>
        </header>

        {/* 筛选标签 */}
        <div className="px-8 pb-4 flex gap-2">
          {tabs.map(tab => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-full text-[13px] font-bold transition-all active:scale-95 ${
                activeTab === tab.key
                  ? "bg-white text-[#4F46E5] shadow-[0_2px_8px_-2px_rgba(0,0,0,0.1)]"
                  : "bg-white/15 text-white/80 border border-white/20 hover:bg-white/25"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 记录列表 */}
        <div className="flex-1 overflow-y-auto px-8 pb-20">
          <div className="max-w-[800px] mx-auto flex flex-col gap-3">
            {filtered.length === 0 ? (
              <div className="bg-white rounded-[16px] shadow-[0_2px_12px_-2px_rgba(0,0,0,0.06)] p-10 flex flex-col items-center gap-3">
                <svg className="w-[40px] h-[40px] text-[#C5C5D2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/></svg>
                <span className="text-[14px] font-medium text-[#C5C5D2]">暂无记录</span>
              </div>
            ) : (
              filtered.map(record => {
                const style = getTypeStyle(record.type)
                const revokable = canRevoke(record.status)
                return (
                  <div
                    key={record.id}
                    className="bg-white rounded-[16px] shadow-[0_2px_12px_-2px_rgba(0,0,0,0.06)] p-5 flex gap-4"
                  >
                    <div className={`w-[40px] h-[40px] rounded-[12px] ${style.bg} flex items-center justify-center flex-shrink-0`}>
                      {style.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[14px] font-bold text-[#1A1A2E]">{record.title}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${getStatusStyle(record.status)}`}>
                          {record.status}
                        </span>
                      </div>
                      <p className="text-[13px] font-medium text-[#555] leading-relaxed mb-1.5">{record.detail}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium text-[#B0B0C0]">申请时间：{record.date}</span>
                        {revokable && (
                          <button
                            type="button"
                            onClick={() => setRevokeTarget(record.id)}
                            className="text-[12px] font-bold text-[#EF4444] bg-[#FEF2F2] px-3 py-1 rounded-full border border-[#FEE2E2] hover:bg-[#FEE2E2] transition-colors active:scale-95"
                          >
                            撤销申请
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>
      </div>

      {/* 撤销确认弹窗 */}
      {revokeTarget !== null && (() => {
        const target = records.find(r => r.id === revokeTarget)
        if (!target) return null
        const revokeContent = {
          leave: {
            title: "撤销请假申请",
            desc: "撤销后请假将不会生效，课程将按原计划正常推送。本次请假机会将退还给您。",
          },
          plan: {
            title: "撤销学习计划变更",
            desc: "撤销后学习计划将保持原有安排不变，课程仍按当前计划时间解锁。",
          },
          "start-time": {
            title: "撤销课程开始时间变更",
            desc: "撤销后课程开始时间将恢复为变更前的日期，后续课程安排不受影响。",
          },
        }[target.type]
        return (
          <div className="absolute inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setRevokeTarget(null)} />
            <div className="relative w-[80%] max-w-[380px] bg-white rounded-[20px] shadow-[0_24px_48px_-12px_rgba(0,0,0,0.25)] p-6 flex flex-col items-center gap-4">
              <button type="button" onClick={() => setRevokeTarget(null)} className="absolute top-4 right-4 w-[32px] h-[32px] rounded-full bg-[#F0F0F5] flex items-center justify-center hover:bg-[#E8E8F0] transition-colors active:scale-90">
                <X className="w-4 h-4 text-[#8B8BA0]" strokeWidth={2.5} />
              </button>
              <div className="w-[52px] h-[52px] rounded-full bg-[#FEF2F2] flex items-center justify-center">
                <svg className="w-[26px] h-[26px]" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
              </div>
              <span className="text-[17px] font-black text-[#1A1A2E]">{revokeContent.title}</span>
              <span className="text-[13px] font-medium text-[#8B8BA0] text-center leading-relaxed">
                {revokeContent.desc}
              </span>
              <div className="flex gap-3 w-full mt-1">
                <button
                  type="button"
                  onClick={() => setRevokeTarget(null)}
                  className="flex-1 py-3 rounded-[12px] text-[14px] font-bold text-[#555] bg-[#F0F0F5] hover:bg-[#E8E8F0] transition-colors active:scale-[0.98]"
                >
                  再想想
                </button>
                <button
                  type="button"
                  onClick={() => handleRevoke(revokeTarget)}
                  className="flex-1 py-3 rounded-[12px] text-[14px] font-bold text-white bg-[#EF4444] hover:bg-[#DC2626] shadow-[0_4px_12px_-3px_rgba(239,68,68,0.4)] transition-colors active:scale-[0.98]"
                >
                  确认撤销
                </button>
              </div>
            </div>
          </div>
        )
      })()}
    </TabletLayout>
  )
}
