"use client"

import { useState, useMemo } from "react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { TabletLayout } from "@/components/tablet-layout"

interface LeaveRequestPageProps {
  onBack: () => void
}

const reasonOptions = [
  "孩子临时有事",
  "家长临时有事",
  "学校放寒暑假",
  "其他",
]

function getMonday(d: Date): Date {
  const date = new Date(d)
  const day = date.getDay()
  const diff = day === 0 ? -6 : 1 - day
  date.setDate(date.getDate() + diff)
  date.setHours(0, 0, 0, 0)
  return date
}

function addWeeks(d: Date, weeks: number): Date {
  const r = new Date(d)
  r.setDate(r.getDate() + weeks * 7)
  return r
}

function fmt(d: Date): string {
  return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, "0")}/${String(d.getDate()).padStart(2, "0")}`
}

function fmtShort(d: Date): string {
  return `${d.getMonth() + 1}月${d.getDate()}日`
}

const currentWeek = 3
const totalWeeks = 8
const completedLessons = 12
const totalLessons = 32
const remainingWeeks = totalWeeks - currentWeek

export function LeaveRequestPage({ onBack }: LeaveRequestPageProps) {
  const [startOption, setStartOption] = useState<"this" | "next" | null>(null)
  const [durationWeeks, setDurationWeeks] = useState<number | null>(null)
  const [reason, setReason] = useState("")
  const [customReason, setCustomReason] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [showStartModal, setShowStartModal] = useState(false)
  const [showDurationModal, setShowDurationModal] = useState(false)

  const thisMonday = useMemo(() => getMonday(new Date()), [])
  const nextMonday = useMemo(() => addWeeks(thisMonday, 1), [thisMonday])

  const startDate = startOption === "this" ? thisMonday : startOption === "next" ? nextMonday : null

  const endDate = startDate && durationWeeks
    ? addWeeks(startDate, durationWeeks)
    : null

  const resumeDate = endDate ? endDate : null

  const isValid = startOption && durationWeeks && (reason || customReason)

  const handleSubmit = () => {
    if (!isValid) return
    setSubmitted(true)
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
          <h1 className="text-[22px] font-black text-white tracking-tight">请假申请</h1>
          <span className="ml-auto text-[12px] font-bold text-white/70 bg-white/15 px-3 py-1 rounded-full">剩余 2 次机会</span>
        </header>

        <div className="flex-1 overflow-y-auto px-8 pb-20">
          <div className="max-w-[800px] mx-auto">

            {submitted ? (
              <div className="bg-white rounded-[16px] shadow-[0_2px_12px_-2px_rgba(0,0,0,0.06)] p-8 flex flex-col items-center gap-4">
                <div className="w-[64px] h-[64px] rounded-full bg-[#DCFCE7] flex items-center justify-center">
                  <svg className="w-[32px] h-[32px]" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <span className="text-[20px] font-black text-[#1A1A2E]">请假申请已提交</span>
                <span className="text-[14px] font-medium text-[#8B8BA0] text-center leading-relaxed">
                  请假时间：{startDate && fmt(startDate)} 至 {endDate && fmt(endDate)}<br />
                  共 {durationWeeks} 周，预计 {resumeDate && fmtShort(resumeDate)} 恢复学习
                </span>
                <button type="button" onClick={onBack} className="mt-2 px-8 py-3 rounded-full bg-[#4F46E5] text-white text-[14px] font-bold hover:bg-[#4338CA] transition-colors active:scale-95">
                  返回
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-4">

                {/* 学习进度 */}
                <div className="bg-white rounded-[16px] shadow-[0_2px_12px_-2px_rgba(0,0,0,0.06)] p-5">
                  <span className="text-[14px] font-bold text-[#8B8BA0] block mb-3">当前学习进度</span>
                  <div className="flex items-center gap-6 text-[13px]">
                    <span className="font-medium text-[#555]">已完成 <strong className="text-[#1A1A2E]">{completedLessons}/{totalLessons}</strong> 节</span>
                    <span className="font-medium text-[#555]">当前第 <strong className="text-[#4F46E5]">{currentWeek}</strong> 周</span>
                    <span className="font-medium text-[#555]">剩余 <strong className="text-[#F97316]">{remainingWeeks}</strong> 周内容</span>
                  </div>
                </div>

                {/* 请假规则 */}
                <div className="bg-[#FFF7ED] rounded-[14px] px-5 py-4">
                  <span className="text-[13px] font-bold text-[#F97316] block mb-2.5">请假规则</span>
                  <ol className="text-[12px] font-medium text-[#92400E] leading-[1.8] list-decimal pl-4 space-y-0.5">
                    <li>申请请假后会重新安排学习计划，请假时间内暂停课程推送</li>
                    <li>1年系统课用户享有 <strong>2 次</strong>请假机会，每次至多请假 <strong>8 周</strong></li>
                    <li>请假开始前可撤销请假，退还请假机会</li>
                    <li>请假时间会跨过放假周</li>
                  </ol>
                </div>

                {/* 请假开始时间 */}
                <div className="bg-white rounded-[16px] shadow-[0_2px_12px_-2px_rgba(0,0,0,0.06)] p-5">
                  <span className="text-[14px] font-bold text-[#8B8BA0] block mb-3">请假开始时间</span>
                  <button
                    type="button"
                    onClick={() => setShowStartModal(true)}
                    className="w-full h-[48px] px-4 rounded-[12px] bg-[#F8F8FC] border border-[#E8E8F0] flex items-center justify-between hover:border-[#4F46E5]/40 transition-colors"
                  >
                    <span className={`text-[14px] font-semibold ${startOption ? "text-[#1A1A2E]" : "text-[#C5C5D2]"}`}>
                      {startOption === "this" ? `本周开始（${fmtShort(thisMonday)}）` : startOption === "next" ? `下周开始（${fmtShort(nextMonday)}）` : "请选择开始时间"}
                    </span>
                    <ChevronRight className="w-[16px] h-[16px] text-[#C5C5D2]" strokeWidth={2} />
                  </button>
                </div>

                {/* 请假时长 */}
                <div className="bg-white rounded-[16px] shadow-[0_2px_12px_-2px_rgba(0,0,0,0.06)] p-5">
                  <span className="text-[14px] font-bold text-[#8B8BA0] block mb-3">请假时长</span>
                  <button
                    type="button"
                    onClick={() => setShowDurationModal(true)}
                    className="w-full h-[48px] px-4 rounded-[12px] bg-[#F8F8FC] border border-[#E8E8F0] flex items-center justify-between hover:border-[#4F46E5]/40 transition-colors"
                  >
                    <span className={`text-[14px] font-semibold ${durationWeeks ? "text-[#1A1A2E]" : "text-[#C5C5D2]"}`}>
                      {durationWeeks
                        ? `请假 ${durationWeeks} 周${resumeDate ? `（${fmtShort(resumeDate)} 恢复学习）` : ""}`
                        : "请选择请假时长"
                      }
                    </span>
                    <ChevronRight className="w-[16px] h-[16px] text-[#C5C5D2]" strokeWidth={2} />
                  </button>
                </div>

                {/* 请假理由 */}
                <div className="bg-white rounded-[16px] shadow-[0_2px_12px_-2px_rgba(0,0,0,0.06)] p-5">
                  <span className="text-[14px] font-bold text-[#8B8BA0] block mb-3">请假理由</span>
                  <div className="flex flex-wrap gap-2 mb-1">
                    {reasonOptions.map(opt => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => { setReason(opt); setCustomReason("") }}
                        className={`px-4 py-2 rounded-full text-[13px] font-semibold border transition-all active:scale-95 ${
                          reason === opt
                            ? "bg-[#4F46E5] text-white border-[#4F46E5]"
                            : "bg-[#F8F8FC] text-[#555] border-[#E8E8F0] hover:border-[#4F46E5]/40"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {reason === "其他" && (
                    <textarea
                      value={customReason}
                      onChange={e => setCustomReason(e.target.value)}
                      placeholder="请输入具体原因..."
                      rows={3}
                      className="w-full mt-3 px-4 py-3 rounded-[12px] bg-[#F8F8FC] border border-[#E8E8F0] text-[14px] font-medium text-[#1A1A2E] outline-none focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/10 transition-all resize-none placeholder:text-[#C5C5D2]"
                    />
                  )}
                </div>

                {/* 提交 */}
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!isValid}
                  className={`w-full py-4 rounded-[14px] text-[16px] font-bold transition-all active:scale-[0.98] ${
                    isValid
                      ? "bg-[#4F46E5] text-white shadow-[0_6px_16px_-4px_rgba(79,70,229,0.4)] hover:bg-[#4338CA]"
                      : "bg-[#E8E8F0] text-[#B0B0C0] cursor-not-allowed"
                  }`}
                >
                  提交请假申请
                </button>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* ====== 开始时间遮罩弹窗 ====== */}
      {showStartModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowStartModal(false)} />
          <div className="relative w-[85%] max-w-[420px] bg-white rounded-[20px] shadow-[0_24px_48px_-12px_rgba(0,0,0,0.25)] overflow-hidden">
            {/* 头部 */}
            <div className="flex items-center justify-between px-6 pt-5 pb-3">
              <span className="text-[17px] font-black text-[#1A1A2E]">选择请假开始时间</span>
              <button type="button" onClick={() => setShowStartModal(false)} className="w-[32px] h-[32px] rounded-full bg-[#F0F0F5] flex items-center justify-center hover:bg-[#E8E8F0] transition-colors active:scale-90">
                <X className="w-4 h-4 text-[#8B8BA0]" strokeWidth={2.5} />
              </button>
            </div>

            {/* 警示 */}
            <div className="mx-5 mb-4 bg-[#FEF2F2] rounded-[12px] px-4 py-3 flex items-start gap-2.5">
              <svg className="w-[16px] h-[16px] text-[#EF4444] flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" x2="12" y1="9" y2="13"/><line x1="12" x2="12.01" y1="17" y2="17"/></svg>
              <span className="text-[11px] font-semibold text-[#991B1B] leading-relaxed">基于过往请假数据，请假后的学习效果会有明显下滑，建议您继续坚持</span>
            </div>

            {/* 选项 */}
            <div className="px-5 pb-5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => { setStartOption("this"); setShowStartModal(false) }}
                className={`w-full px-5 py-4 rounded-[14px] border-2 flex items-center justify-between transition-all active:scale-[0.98] ${
                  startOption === "this"
                    ? "border-[#4F46E5] bg-[#EEF2FF]"
                    : "border-[#E8E8F0] bg-white hover:border-[#4F46E5]/30"
                }`}
              >
                <div className="flex flex-col items-start gap-0.5">
                  <span className="text-[15px] font-bold text-[#1A1A2E]">本周开始请假</span>
                  <span className="text-[12px] font-medium text-[#8B8BA0]">{fmtShort(thisMonday)} 起暂停课程推送</span>
                </div>
                {startOption === "this" && (
                  <div className="w-[22px] h-[22px] rounded-full bg-[#4F46E5] flex items-center justify-center flex-shrink-0">
                    <svg className="w-[12px] h-[12px] text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                )}
              </button>

              <button
                type="button"
                onClick={() => { setStartOption("next"); setShowStartModal(false) }}
                className={`w-full px-5 py-4 rounded-[14px] border-2 flex items-center justify-between transition-all active:scale-[0.98] ${
                  startOption === "next"
                    ? "border-[#4F46E5] bg-[#EEF2FF]"
                    : "border-[#E8E8F0] bg-white hover:border-[#4F46E5]/30"
                }`}
              >
                <div className="flex flex-col items-start gap-0.5">
                  <span className="text-[15px] font-bold text-[#1A1A2E]">下周开始请假</span>
                  <span className="text-[12px] font-medium text-[#8B8BA0]">{fmtShort(nextMonday)} 起暂停课程推送</span>
                </div>
                {startOption === "next" && (
                  <div className="w-[22px] h-[22px] rounded-full bg-[#4F46E5] flex items-center justify-center flex-shrink-0">
                    <svg className="w-[12px] h-[12px] text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====== 请假时长遮罩弹窗 ====== */}
      {showDurationModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowDurationModal(false)} />
          <div className="relative w-[85%] max-w-[420px] bg-white rounded-[20px] shadow-[0_24px_48px_-12px_rgba(0,0,0,0.25)] overflow-hidden max-h-[80%] flex flex-col">
            {/* 头部 */}
            <div className="flex items-center justify-between px-6 pt-5 pb-3 flex-shrink-0">
              <span className="text-[17px] font-black text-[#1A1A2E]">选择请假时长</span>
              <button type="button" onClick={() => setShowDurationModal(false)} className="w-[32px] h-[32px] rounded-full bg-[#F0F0F5] flex items-center justify-center hover:bg-[#E8E8F0] transition-colors active:scale-90">
                <X className="w-4 h-4 text-[#8B8BA0]" strokeWidth={2.5} />
              </button>
            </div>

            {/* 提示 */}
            <div className="mx-5 mb-3 bg-[#EEF2FF] rounded-[12px] px-4 py-2.5 flex-shrink-0">
              <span className="text-[11px] font-semibold text-[#4F46E5] leading-relaxed">1年系统课用户享有 <strong>2 次</strong>请假机会，单次请假至多可请 <strong>8 周</strong></span>
            </div>

            {/* 选项列表 */}
            <div className="px-5 pb-5 flex flex-col gap-2 overflow-y-auto flex-1">
              {Array.from({ length: 8 }).map((_, i) => {
                const weeks = i + 1
                const resume = startDate ? addWeeks(startDate, weeks) : addWeeks(nextMonday, weeks)
                const isSelected = durationWeeks === weeks
                return (
                  <button
                    key={weeks}
                    type="button"
                    onClick={() => { setDurationWeeks(weeks); setShowDurationModal(false) }}
                    className={`w-full px-5 py-3.5 rounded-[12px] border-2 flex items-center justify-between transition-all active:scale-[0.98] ${
                      isSelected
                        ? "border-[#4F46E5] bg-[#EEF2FF]"
                        : "border-[#E8E8F0] bg-white hover:border-[#4F46E5]/30"
                    }`}
                  >
                    <span className="text-[14px] font-bold text-[#1A1A2E]">请假 {weeks} 周</span>
                    <span className="text-[12px] font-medium text-[#8B8BA0]">{fmtShort(resume)} 继续学习</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </TabletLayout>
  )
}
