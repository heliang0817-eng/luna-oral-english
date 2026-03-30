"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { TabletLayout } from "@/components/tablet-layout"

interface StudySettingsPageProps {
  onBack: () => void
  onLeaveRequest: () => void
  onStudyPlan: () => void
}

const currentWeek = 3
const totalWeeks = 8
const completedLessons = 12
const totalLessons = 32
const remainingWeeks = totalWeeks - currentWeek

export function StudySettingsPage({ onBack, onLeaveRequest, onStudyPlan }: StudySettingsPageProps) {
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
          <h1 className="text-[22px] font-black text-white tracking-tight">学习设置</h1>
        </header>

        <div className="flex-1 overflow-y-auto px-8 pb-20">
          <div className="max-w-[800px] mx-auto flex flex-col gap-4">

            {/* 学习进度概览 */}
            <div className="bg-white rounded-[16px] shadow-[0_2px_12px_-2px_rgba(0,0,0,0.06)] p-6">
              <span className="text-[14px] font-bold text-[#8B8BA0] block mb-4">当前学习进度</span>
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[14px] font-medium text-[#555]">课程级别</span>
                  <span className="text-[14px] font-black text-[#1A1A2E]">L2 · 初级进阶</span>
                </div>
                <div className="h-px bg-[#F0F0F5]" />
                <div className="flex items-center justify-between">
                  <span className="text-[14px] font-medium text-[#555]">已完成课程</span>
                  <span className="text-[14px] font-black text-[#4F46E5]">{completedLessons} / {totalLessons} 节</span>
                </div>
                <div className="h-px bg-[#F0F0F5]" />
                <div className="flex items-center justify-between">
                  <span className="text-[14px] font-medium text-[#555]">当前进度</span>
                  <span className="text-[14px] font-black text-[#1A1A2E]">第 {currentWeek} 周 / 共 {totalWeeks} 周</span>
                </div>
                <div className="h-px bg-[#F0F0F5]" />
                <div className="flex items-center justify-between">
                  <span className="text-[14px] font-medium text-[#555]">剩余学习周</span>
                  <span className="text-[14px] font-black text-[#F97316]">{remainingWeeks} 周</span>
                </div>
              </div>
            </div>

            {/* 操作卡片 */}
            <button
              type="button"
              onClick={onLeaveRequest}
              className="w-full bg-white rounded-[16px] shadow-[0_2px_12px_-2px_rgba(0,0,0,0.06)] p-6 flex items-center gap-4 hover:bg-[#FAFAFD] transition-colors active:scale-[0.99] text-left"
            >
              <div className="w-[48px] h-[48px] rounded-[14px] bg-[#FFF5F0] flex items-center justify-center flex-shrink-0">
                <svg className="w-[24px] h-[24px]" viewBox="0 0 24 24" fill="none" stroke="#F97316" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/><path d="m9 16 2 2 4-4"/></svg>
              </div>
              <div className="flex-1 flex flex-col gap-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-[16px] font-bold text-[#1A1A2E]">请假申请</span>
                  <span className="text-[11px] font-bold text-[#F97316] bg-[#FFF5F0] px-2 py-0.5 rounded-full border border-[#F97316]/15">剩余 2 次</span>
                </div>
                <span className="text-[12px] font-medium text-[#8B8BA0]">临时有事？提交请假申请，课程为你保留（最多 2 次机会）</span>
              </div>
              <ChevronRight className="w-[18px] h-[18px] text-[#C5C5D2] flex-shrink-0" strokeWidth={2} />
            </button>

            <button
              type="button"
              onClick={onStudyPlan}
              className="w-full bg-white rounded-[16px] shadow-[0_2px_12px_-2px_rgba(0,0,0,0.06)] p-6 flex items-center gap-4 hover:bg-[#FAFAFD] transition-colors active:scale-[0.99] text-left"
            >
              <div className="w-[48px] h-[48px] rounded-[14px] bg-[#EEF2FF] flex items-center justify-center flex-shrink-0">
                <svg className="w-[24px] h-[24px]" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              </div>
              <div className="flex-1 flex flex-col gap-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-[16px] font-bold text-[#1A1A2E]">设置学习计划</span>
                  <span className="text-[11px] font-bold text-[#4F46E5] bg-[#EEF2FF] px-2 py-0.5 rounded-full border border-[#4F46E5]/15">不限次数 · 次周生效</span>
                </div>
                <span className="text-[12px] font-medium text-[#8B8BA0]">购买后下周起每周解锁 2 节，可调整每周解锁时间</span>
              </div>
              <ChevronRight className="w-[18px] h-[18px] text-[#C5C5D2] flex-shrink-0" strokeWidth={2} />
            </button>

          </div>
        </div>
      </div>
    </TabletLayout>
  )
}
