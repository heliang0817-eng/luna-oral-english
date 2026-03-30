"use client"

import { ChevronLeft } from "lucide-react"
import { TabletLayout } from "@/components/tablet-layout"

interface StudyManagePageProps {
  onBack: () => void
  onManage: () => void
  onRecords: () => void
}

const currentLevel = "L2"
const currentWeek = 3
const totalWeeks = 8
const completedLessons = 12
const totalLessons = 32
const progressPercent = Math.round((completedLessons / totalLessons) * 100)
const remainingWeeks = totalWeeks - currentWeek

export function StudyManagePage({ onBack, onManage, onRecords }: StudyManagePageProps) {
  return (
    <TabletLayout noBg>
      <div className="absolute inset-0 overflow-hidden" style={{ background: "linear-gradient(160deg, #B8B0E6 0%, #C5BEF0 25%, #D0C9F5 50%, #CBBEF2 75%, #D5CFF8 100%)" }} />

      <div className="relative z-10 h-full flex flex-col font-sans">
        {/* 顶部导航 */}
        <header className="flex items-center gap-4 px-8 pt-7 pb-4">
          <button
            type="button"
            aria-label="返回"
            onClick={onBack}
            className="w-[44px] h-[44px] rounded-full bg-white/20 backdrop-blur-sm border border-white/25 flex items-center justify-center hover:bg-white/30 transition-all duration-200 active:scale-95"
          >
            <ChevronLeft className="w-5 h-5 text-white" strokeWidth={2.5} />
          </button>
          <h1 className="text-[22px] font-black text-white tracking-tight flex-1">学习管理</h1>
          <button
            type="button"
            onClick={onRecords}
            className="px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/25 text-white text-[13px] font-bold hover:bg-white/30 transition-all duration-200 active:scale-95"
          >
            管理记录
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-8 pb-20">
          <div className="max-w-[800px] mx-auto flex flex-col gap-4">

            {/* 课程级别卡片 */}
            <div className="bg-white rounded-[16px] shadow-[0_2px_12px_-2px_rgba(0,0,0,0.06)] p-6">
              <div className="flex items-center justify-between mb-5">
                <span className="text-[14px] font-bold text-[#8B8BA0]">当前课程级别</span>
                <span className="text-[12px] font-semibold text-[#4F46E5] bg-[#EEF2FF] px-3 py-1 rounded-full">英语口语课</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-[64px] h-[64px] rounded-[16px] bg-gradient-to-br from-[#6B4BFF] to-[#5B3FE0] flex items-center justify-center shadow-[0_6px_16px_-4px_rgba(107,75,255,0.4)]">
                  <span className="text-[24px] font-black text-white">{currentLevel}</span>
                </div>
                <div className="flex-1 flex flex-col gap-1">
                  <span className="text-[20px] font-black text-[#1A1A2E]">Level 2 · 初级进阶</span>
                  <span className="text-[13px] font-medium text-[#8B8BA0]">共 {totalWeeks} 周 · {totalLessons} 节课程 · 每周解锁 2 节</span>
                </div>
                <button
                  type="button"
                  onClick={onManage}
                  className="px-4 py-2 rounded-full bg-[#4F46E5] text-white text-[13px] font-bold hover:bg-[#4338CA] transition-colors active:scale-95 shadow-[0_4px_12px_-3px_rgba(79,70,229,0.35)] flex-shrink-0"
                >
                  管理
                </button>
              </div>
            </div>

            {/* 学习进度卡片 */}
            <div className="bg-white rounded-[16px] shadow-[0_2px_12px_-2px_rgba(0,0,0,0.06)] p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[14px] font-bold text-[#8B8BA0]">学习进度</span>
                <span className="text-[14px] font-black text-[#4F46E5]">{progressPercent}%</span>
              </div>

              {/* 进度条 */}
              <div className="w-full h-[12px] bg-[#F0F0F5] rounded-full overflow-hidden mb-4">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${progressPercent}%`,
                    background: "linear-gradient(90deg, #6B4BFF 0%, #8B6CFF 100%)",
                  }}
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-[#8B8BA0]">已完成 <span className="font-black text-[#1A1A2E]">{completedLessons}</span> 节</span>
                <span className="text-[13px] font-medium text-[#8B8BA0]">剩余 <span className="font-black text-[#1A1A2E]">{totalLessons - completedLessons}</span> 节</span>
              </div>
            </div>

            {/* 周进度卡片 */}
            <div className="bg-white rounded-[16px] shadow-[0_2px_12px_-2px_rgba(0,0,0,0.06)] p-6">
              <span className="text-[14px] font-bold text-[#8B8BA0] block mb-5">周学习进度</span>

              <div className="flex items-center gap-6 mb-5">
                <div className="flex flex-col items-center">
                  <span className="text-[36px] font-black text-[#4F46E5] leading-none">第{currentWeek}周</span>
                  <span className="text-[12px] font-medium text-[#8B8BA0] mt-1.5">当前学习周</span>
                </div>
                <div className="w-px h-12 bg-[#F0F0F5]" />
                <div className="flex flex-col items-center">
                  <span className="text-[36px] font-black text-[#F97316] leading-none">{remainingWeeks}周</span>
                  <span className="text-[12px] font-medium text-[#8B8BA0] mt-1.5">剩余学习内容</span>
                </div>
              </div>

              {/* 周进度指示器 */}
              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalWeeks }).map((_, i) => {
                  const isCompleted = i < currentWeek - 1
                  const isCurrent = i === currentWeek - 1
                  return (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                      <div
                        className={`w-full h-[8px] rounded-full transition-all ${
                          isCompleted
                            ? "bg-[#6B4BFF]"
                            : isCurrent
                              ? "bg-gradient-to-r from-[#6B4BFF] to-[#B8A5FF]"
                              : "bg-[#F0F0F5]"
                        }`}
                      />
                      <span className={`text-[10px] font-bold ${
                        isCurrent ? "text-[#4F46E5]" : isCompleted ? "text-[#8B8BA0]" : "text-[#C5C5D2]"
                      }`}>
                        {i + 1}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* 解锁规则说明 */}
            <div className="bg-[#FFF7ED] rounded-[16px] shadow-[0_2px_12px_-2px_rgba(0,0,0,0.06)] p-5 border border-[#FFEDD5]">
              <div className="flex items-start gap-3">
                <div className="w-[36px] h-[36px] rounded-[10px] bg-[#FFEDD5] flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-[18px] h-[18px] text-[#F97316]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[14px] font-bold text-[#C2410C]">课程解锁规则</span>
                  <span className="text-[13px] text-[#9A3412] leading-relaxed">购买课程后，将于<strong>下周</strong>开始每周解锁 2 节新课程。每周的解锁时间可在「设置学习计划」中自定义调整。</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </TabletLayout>
  )
}
