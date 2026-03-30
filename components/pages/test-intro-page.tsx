"use client"

import { TabletLayout } from "@/components/tablet-layout"
import { WhimsicalBackground } from "@/components/whimsical-background"
import { Student } from "@/lib/demo-state"

interface TestIntroPageProps {
  onBack: () => void
  onStartTest: () => void
  onSkip: () => void
  student: Student | null
}

export function TestIntroPage({ onBack, onStartTest, onSkip }: TestIntroPageProps) {
  return (
    <TabletLayout noBg>
      <div className="absolute inset-0 bg-main-gradient overflow-hidden" />
      <WhimsicalBackground />

      <div className="relative z-10 h-full flex flex-col items-center justify-center font-sans px-10">
        {/* 返回按钮 */}
        <button
          type="button"
          aria-label="返回"
          onClick={onBack}
          className="absolute top-8 left-10 w-[44px] h-[44px] rounded-[16px] bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all duration-300 active:scale-95"
        >
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* 中心内容 */}
        <div className="flex flex-col items-center max-w-[480px] text-center">
          {/* Luna老师头像 */}
          <div className="w-[120px] h-[120px] rounded-full bg-white/15 backdrop-blur-md border-[3px] border-white/30 flex items-center justify-center mb-7 shadow-[0_16px_40px_-10px_rgba(0,0,0,0.2)]">
            <svg viewBox="0 0 64 64" className="w-[80px] h-[80px]">
              <circle cx="32" cy="32" r="28" fill="#FFE0BD" />
              <ellipse cx="32" cy="24" rx="16" ry="13" fill="#C45C26" />
              <circle cx="24" cy="30" r="3.5" fill="#333" />
              <circle cx="40" cy="30" r="3.5" fill="#333" />
              <circle cx="25.5" cy="28.5" r="1.2" fill="white" />
              <circle cx="41.5" cy="28.5" r="1.2" fill="white" />
              <path d="M26 38 Q32 43 38 38" stroke="#E57373" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <ellipse cx="20" cy="35" rx="4" ry="2.5" fill="#FFB4B4" opacity="0.5" />
              <ellipse cx="44" cy="35" rx="4" ry="2.5" fill="#FFB4B4" opacity="0.5" />
            </svg>
          </div>

          {/* 对话气泡 */}
          <div className="bg-white/95 backdrop-blur-2xl rounded-[28px] px-10 py-8 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.15)] border border-white/60 relative mb-10">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-white/95 border border-white/60 rotate-45 rounded-[4px]" style={{ borderBottom: "none", borderRight: "none" }} />
            <p className="text-[20px] font-bold text-[#1A1A2E] leading-relaxed relative z-10">
              检测到一位聪明的访客！<br />
              我是你的 <span className="text-[#7C3AED] font-extrabold">Luna老师</span>，<br />
              开始学习之前，先来回答几个问题吧！<br />
              让我更加了解你
            </p>
          </div>

          {/* 按钮 */}
          <div className="flex gap-4 w-full max-w-[360px]">
            <button
              type="button"
              onClick={onSkip}
              className="h-[54px] px-7 rounded-[18px] bg-white/10 backdrop-blur-md border border-white/25 text-white font-bold text-[15px] hover:bg-white/20 active:scale-[0.97] transition-all duration-300"
            >
              稍后再说
            </button>
            <button
              type="button"
              onClick={onStartTest}
              className="flex-1 h-[54px] rounded-[18px] bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white font-extrabold text-[17px] shadow-[0_8px_24px_-6px_rgba(124,58,237,0.5)] hover:shadow-[0_12px_32px_-6px_rgba(124,58,237,0.6)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300"
            >
              开始 →
            </button>
          </div>
        </div>
      </div>
    </TabletLayout>
  )
}
