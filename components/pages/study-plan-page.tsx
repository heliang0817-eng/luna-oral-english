"use client"

import { useState } from "react"
import { ChevronLeft } from "lucide-react"
import { TabletLayout } from "@/components/tablet-layout"

interface StudyPlanPageProps {
  onBack: () => void
}

const dayOptions = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"]

const savedPlan = { day1: "周二", day2: "周五" }

export function StudyPlanPage({ onBack }: StudyPlanPageProps) {
  const [lesson1Day, setLesson1Day] = useState(savedPlan.day1)
  const [lesson2Day, setLesson2Day] = useState(savedPlan.day2)
  const [saved, setSaved] = useState(false)

  const day1Idx = dayOptions.indexOf(lesson1Day)
  const day2Idx = dayOptions.indexOf(lesson2Day)
  const orderValid = day1Idx < day2Idx

  const handleSave = () => {
    if (!orderValid) return
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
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
          <h1 className="text-[22px] font-black text-white tracking-tight">设置学习计划</h1>
        </header>

        <div className="flex-1 overflow-y-auto px-8 pb-20">
          <div className="max-w-[800px] mx-auto flex flex-col gap-4">

            {/* 说明 */}
            <div className="bg-[#EEF2FF] rounded-[14px] px-5 py-4 flex items-start gap-3">
              <svg className="w-[20px] h-[20px] text-[#4F46E5] flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
              <span className="text-[13px] font-medium text-[#4F46E5] leading-relaxed">
                购买课程后下周起，每周解锁 <strong>2 节</strong> 课程。请为每节课选择解锁的星期，第二节课不能早于第一节课。<strong>修改后次周生效。</strong>
              </span>
            </div>

            {/* 次周生效提示 */}
            <div className="bg-[#FFF7ED] rounded-[14px] px-5 py-3 flex items-center gap-3">
              <svg className="w-[18px] h-[18px] text-[#F97316] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span className="text-[13px] font-semibold text-[#F97316]">修改学习计划后，将于下一周开始生效</span>
            </div>

            {/* 第一节课 */}
            <div className="bg-white rounded-[16px] shadow-[0_2px_12px_-2px_rgba(0,0,0,0.06)] p-6">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-[28px] h-[28px] rounded-full bg-[#4F46E5] flex items-center justify-center">
                  <span className="text-[12px] font-black text-white">1</span>
                </div>
                <span className="text-[15px] font-bold text-[#1A1A2E]">第一节课</span>
              </div>

              <div className="flex gap-2">
                {dayOptions.map(d => {
                  const isSelected = lesson1Day === d
                  const isSavedDay = savedPlan.day1 === d
                  return (
                    <div key={d} className="flex-1 relative">
                      {isSavedDay && (
                        <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-bold text-[#16A34A] bg-[#DCFCE7] px-1.5 py-0.5 rounded-full whitespace-nowrap z-10">
                          当前
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => setLesson1Day(d)}
                        className={`w-full h-[44px] rounded-[12px] text-[14px] font-bold transition-all active:scale-95 ${
                          isSelected
                            ? "bg-[#4F46E5] text-white shadow-[0_4px_12px_-3px_rgba(79,70,229,0.4)]"
                            : isSavedDay
                              ? "bg-[#F8F8FC] text-[#4F46E5] border-2 border-[#4F46E5]/30"
                              : "bg-[#F8F8FC] text-[#555] border border-[#E8E8F0] hover:border-[#4F46E5]/40"
                        }`}
                      >
                        {d}
                      </button>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* 第二节课 */}
            <div className="bg-white rounded-[16px] shadow-[0_2px_12px_-2px_rgba(0,0,0,0.06)] p-6">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-[28px] h-[28px] rounded-full bg-[#F97316] flex items-center justify-center">
                  <span className="text-[12px] font-black text-white">2</span>
                </div>
                <span className="text-[15px] font-bold text-[#1A1A2E]">第二节课</span>
              </div>

              <div className="flex gap-2">
                {dayOptions.map(d => {
                  const isSelected = lesson2Day === d
                  const isSavedDay = savedPlan.day2 === d
                  return (
                    <div key={d} className="flex-1 relative">
                      {isSavedDay && (
                        <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-bold text-[#16A34A] bg-[#DCFCE7] px-1.5 py-0.5 rounded-full whitespace-nowrap z-10">
                          当前
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => setLesson2Day(d)}
                        className={`w-full h-[44px] rounded-[12px] text-[14px] font-bold transition-all active:scale-95 ${
                          isSelected
                            ? "bg-[#F97316] text-white shadow-[0_4px_12px_-3px_rgba(249,115,22,0.4)]"
                            : isSavedDay
                              ? "bg-[#F8F8FC] text-[#F97316] border-2 border-[#F97316]/30"
                              : "bg-[#F8F8FC] text-[#555] border border-[#E8E8F0] hover:border-[#F97316]/40"
                        }`}
                      >
                        {d}
                      </button>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* 校验错误提示 */}
            {!orderValid && (
              <div className="bg-[#FEF2F2] rounded-[14px] px-5 py-3 flex items-center gap-3">
                <svg className="w-[18px] h-[18px] text-[#EF4444] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
                <span className="text-[13px] font-semibold text-[#EF4444]">第二节课不能早于或等于第一节课，请调整</span>
              </div>
            )}

            {/* 保存按钮 */}
            <button
              type="button"
              onClick={handleSave}
              disabled={!orderValid}
              className={`w-full py-4 rounded-[14px] text-[16px] font-bold transition-all active:scale-[0.98] ${
                saved
                  ? "bg-[#16A34A] text-white shadow-[0_6px_16px_-4px_rgba(22,163,74,0.4)]"
                  : orderValid
                    ? "bg-[#4F46E5] text-white shadow-[0_6px_16px_-4px_rgba(79,70,229,0.4)] hover:bg-[#4338CA]"
                    : "bg-[#E8E8F0] text-[#B0B0C0] cursor-not-allowed"
              }`}
            >
              {saved ? "✓ 已保存，次周生效" : "保存学习计划"}
            </button>

          </div>
        </div>
      </div>
    </TabletLayout>
  )
}
