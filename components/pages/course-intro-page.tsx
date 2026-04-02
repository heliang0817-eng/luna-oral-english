"use client"

import { TabletLayout } from "@/components/tablet-layout"

interface CourseIntroPageProps {
  onBack: () => void
  onStart: () => void
  courseTitle: string
  courseSubtitle: string
  courseLevel: string
  coverImage: string
  canStart: boolean
}

const learningGoals: Record<string, string[]> = {
  "A Fun Day": [
    "学习「日常活动」相关的核心词汇",
    "学习使用 I like… 句型表达自己的喜好\n  如：I like reading books.\n  I like playing games.",
    "能够通过绘本阅读，理解并跟读与日常生活相关的完整句式表达",
    "能够在「你说我猜」互动环节中，运用围绕目标词汇进行口语表达",
  ],
  "Let's Go to the Beach!": [
    "学习「海边主题」相关的核心词汇",
    "学习使用 I like… 句型表达自己的喜好\n  如：I like fishing in the sea.\n  I like playing on the beach.",
    "能够通过绘本阅读，理解并跟读与海边场景相关的完整句式表达",
    "能够在「你说我画」创作环节中，运用围绕目标词汇进行口语表达",
  ],
  "I Like Fishing!": [
    "学习「户外活动」相关的核心词汇",
    "学习使用 Let\u2019s… 句型发出邀请\n  如：Let\u2019s go fishing!\n  Let\u2019s play together!",
    "能够通过绘本阅读，理解并跟读与户外活动相关的完整句式表达",
    "能够在角色扮演环节中，运用目标句型进行口语对话",
  ],
  "Colors Around Us": [
    "学习「颜色」相关的核心词汇",
    "学习使用 What color is…? 句型进行提问\n  如：What color is the sky?\n  It\u2019s blue!",
    "能够通过绘本阅读，理解并跟读与颜色描述相关的完整句式",
    "能够在互动游戏中，运用颜色词汇进行口语表达",
  ],
}

const defaultGoals = [
  "学习本课主题相关的核心词汇",
  "掌握本课重点句型并能够灵活运用",
  "通过绘本阅读，理解并跟读相关的完整句式表达",
  "在互动环节中，运用目标词汇进行口语表达",
]

export function CourseIntroPage({
  onBack,
  onStart,
  courseTitle,
  courseSubtitle,
  courseLevel,
  coverImage,
  canStart,
}: CourseIntroPageProps) {
  const goals = learningGoals[courseTitle] || defaultGoals

  return (
    <TabletLayout noBg>
      <div className="absolute inset-0 overflow-hidden bg-main-gradient" />

      <div className="relative z-10 h-full flex flex-col font-sans">
        {/* 顶部导航 */}
        <header className="flex items-center justify-center px-8 pt-6 pb-3 flex-shrink-0 relative">
          <button
            type="button"
            aria-label="返回"
            onClick={onBack}
            className="absolute left-8 w-[44px] h-[44px] rounded-full bg-white/20 backdrop-blur-sm border border-white/25 flex items-center justify-center hover:bg-white/30 transition-all duration-200 active:scale-95"
          >
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-[22px] font-black text-white tracking-tight drop-shadow-sm" style={{ fontFamily: "'Nunito', system-ui, sans-serif" }}>
            课程介绍
          </h1>
        </header>

        {/* 提示条 */}
        {!canStart && (
          <div className="mx-8 mb-3 bg-[#FFF7ED] rounded-[12px] px-4 py-2.5 flex items-center gap-2.5 border border-[#FFEDD5]">
            <div className="w-[20px] h-[20px] rounded-full bg-[#FFEDD5] flex items-center justify-center flex-shrink-0">
              <svg className="w-[12px] h-[12px] text-[#F97316]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" />
              </svg>
            </div>
            <span className="text-[13px] font-bold text-[#C2410C] leading-snug">请先完成前面的课程，才能开始当前课程学习。</span>
          </div>
        )}

        {/* 主体内容 */}
        <div className="flex-1 mx-8 mb-3 flex gap-5 min-h-0 overflow-hidden">
          {/* 左侧 — 课程封面 */}
          <div className="w-[45%] flex flex-col">
            <div className="flex-1 bg-white/90 backdrop-blur-2xl rounded-[24px] border border-white/70 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.1)] flex flex-col overflow-hidden">
              <div className="flex-1 p-5 flex items-center justify-center">
                <div className="w-full rounded-[20px] overflow-hidden shadow-[0_8px_24px_-6px_rgba(0,0,0,0.15)]" style={{ aspectRatio: "4/3" }}>
                  <img src={coverImage} alt={courseTitle} className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="px-6 pb-6 pt-1">
                <h2 className="text-[22px] font-black text-[#1A1A2E] leading-snug mb-2" style={{ fontFamily: "'Nunito', system-ui, sans-serif" }}>
                  {courseTitle}
                </h2>
                <span className="inline-block text-[12px] font-bold text-[#6B4BFF] bg-[#EEF2FF] px-3 py-1 rounded-full border border-[#C7D2FE]">
                  Level {courseLevel.replace("L", "")}
                </span>
              </div>
            </div>
          </div>

          {/* 右侧 — AI外教 + 学习目标 */}
          <div className="flex-1 flex flex-col gap-4 min-h-0">
            {/* AI 外教卡片 */}
            <div className="bg-white/90 backdrop-blur-2xl rounded-[24px] border border-white/70 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.08)] p-5 flex-shrink-0">
              <div className="flex justify-end mb-3">
                <span className="text-[13px] font-black text-white bg-gradient-to-r from-[#6B4BFF] to-[#8B6CFF] px-4 py-1.5 rounded-full shadow-sm">
                  AI 外教
                </span>
              </div>
              <div className="flex items-start gap-3.5">
                <div className="w-[52px] h-[52px] rounded-full overflow-hidden flex-shrink-0 border-2 border-[#EDE9FE] shadow-sm">
                  <svg viewBox="0 0 52 52" className="w-full h-full">
                    <circle cx="26" cy="26" r="26" fill="#FFF3E0" />
                    <ellipse cx="26" cy="18" rx="12" ry="10" fill="#C45C26" />
                    <circle cx="26" cy="26" r="14" fill="#FFE0BD" />
                    <circle cx="21" cy="24" r="2.5" fill="#333" />
                    <circle cx="31" cy="24" r="2.5" fill="#333" />
                    <circle cx="20" cy="22.5" r="0.8" fill="white" />
                    <circle cx="30" cy="22.5" r="0.8" fill="white" />
                    <path d="M22 30 Q26 33 30 30" stroke="#E57373" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                    <ellipse cx="17" cy="27" rx="3" ry="2" fill="#FFCDD2" opacity="0.5" />
                    <ellipse cx="35" cy="27" rx="3" ry="2" fill="#FFCDD2" opacity="0.5" />
                  </svg>
                </div>
                <div className="flex-1 bg-[#F8FAFC] rounded-[14px] px-4 py-3 border border-[#F1F5F9]">
                  <p className="text-[14px] font-semibold text-[#1A1A2E] leading-relaxed">
                    Hi, I&apos;m Luna.<br />
                    Let&apos;s learn some English! See you inside!
                  </p>
                </div>
              </div>
            </div>

            {/* 学习目标卡片 */}
            <div className="bg-white/90 backdrop-blur-2xl rounded-[24px] border border-white/70 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.08)] p-5 flex-1 min-h-0 overflow-y-auto">
              <div className="flex justify-end mb-3">
                <span className="text-[13px] font-black text-white bg-gradient-to-r from-[#6B4BFF] to-[#8B6CFF] px-4 py-1.5 rounded-full shadow-sm">
                  学习目标
                </span>
              </div>
              <div className="flex flex-col gap-3">
                {goals.map((goal, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <span className="text-[13px] font-black text-[#6B4BFF] mt-0.5 flex-shrink-0">{i + 1}.</span>
                    <p className="text-[13px] text-[#334155] font-medium leading-relaxed whitespace-pre-line">{goal}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 底部按钮 */}
        <div className="flex-shrink-0 px-8 pb-5">
          <button
            type="button"
            onClick={canStart ? onStart : undefined}
            disabled={!canStart}
            className={`w-full h-[52px] rounded-full text-[16px] font-black tracking-wide transition-all duration-300 ${
              canStart
                ? "bg-gradient-to-r from-[#6B4BFF] to-[#5B3FE0] text-white shadow-[0_8px_24px_-6px_rgba(107,75,255,0.5)] hover:-translate-y-0.5 active:scale-[0.98]"
                : "bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed"
            }`}
          >
            开始学习
          </button>
        </div>
      </div>
    </TabletLayout>
  )
}
