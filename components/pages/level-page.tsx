"use client"

import { ChevronLeft } from "lucide-react"
import { TabletLayout } from "@/components/tablet-layout"

interface LevelPageProps {
  onBack: () => void
  onUnitClick?: (unitId: number) => void
  onLevelSelect?: () => void
}

interface UnitInfo {
  id: number
  name: string
  lessonCount: number
  status: "completed" | "learning" | "locked"
  progress?: string
}

const levelInfo = {
  level: "L2",
  name: "Elementary",
  description: "适合有一定英语基础的小朋友，涵盖日常对话、基础语法和常见词汇，培养孩子的英语表达能力和学习兴趣。",
  totalUnits: 12,
  totalLessons: 48,
}

const units: UnitInfo[] = [
  { id: 1, name: "Hello World", lessonCount: 4, status: "learning", progress: "3/4" },
  { id: 2, name: "My Family", lessonCount: 4, status: "locked" },
  { id: 3, name: "At School", lessonCount: 4, status: "locked" },
  { id: 4, name: "Food & Drinks", lessonCount: 4, status: "locked" },
  { id: 5, name: "Animals", lessonCount: 4, status: "locked" },
  { id: 6, name: "Colors & Shapes", lessonCount: 4, status: "locked" },
  { id: 7, name: "Weather & Seasons", lessonCount: 4, status: "locked" },
  { id: 8, name: "My Body", lessonCount: 4, status: "locked" },
  { id: 9, name: "Sports & Hobbies", lessonCount: 4, status: "locked" },
  { id: 10, name: "Around Town", lessonCount: 4, status: "locked" },
  { id: 11, name: "Travel & Transport", lessonCount: 4, status: "locked" },
  { id: 12, name: "Celebrations", lessonCount: 4, status: "locked" },
]

export function LevelPage({ onBack, onUnitClick, onLevelSelect }: LevelPageProps) {
  const completedUnits = units.filter(u => u.status === "completed").length

  return (
    <TabletLayout noBg>
      <div className="absolute inset-0 overflow-hidden" style={{ background: "linear-gradient(160deg, #7C6BC4 0%, #8B7BD4 25%, #9B8DE0 50%, #A899E8 75%, #B5A6EE 100%)" }} />

      <div className="relative z-10 h-full flex flex-col font-sans">
        {/* 顶部导航 */}
        <div className="px-8 pt-7 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="返回"
              onClick={onBack}
              className="w-[44px] h-[44px] rounded-full bg-white/20 backdrop-blur-sm border border-white/25 flex items-center justify-center hover:bg-white/30 transition-all duration-200 active:scale-95"
            >
              <ChevronLeft className="w-5 h-5 text-white" strokeWidth={2.5} />
            </button>
            <h1 className="text-white font-black text-[20px] drop-shadow-sm" style={{ fontFamily: "'Nunito', system-ui, sans-serif" }}>我的级别</h1>
          </div>
          <button
            type="button"
            onClick={() => onLevelSelect?.()}
            className="flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2.5 border border-white/20 hover:bg-white/25 active:scale-[0.96] transition-all duration-200"
          >
            <svg viewBox="0 0 20 20" className="w-[16px] h-[16px]" fill="none">
              <path d="M10 3L12 7.5H17L13 10.5L14.5 15L10 12L5.5 15L7 10.5L3 7.5H8L10 3Z" fill="#FFD93D" stroke="#FFB347" strokeWidth="1" />
            </svg>
            <span className="text-white font-bold text-[13px]">切换级别</span>
            <svg viewBox="0 0 16 16" className="w-[12px] h-[12px] text-white/50"><path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>
          </button>
        </div>

        {/* 级别卡片 */}
        <div className="px-8 mt-6">
          <div className="bg-white/15 backdrop-blur-md rounded-[28px] border border-white/20 p-6 flex gap-6 items-center">
            {/* 级别徽章 */}
            <div className="shrink-0 w-[88px] h-[88px] rounded-[24px] bg-gradient-to-br from-[#FFE066] via-[#FFB347] to-[#FF7A45] flex items-center justify-center shadow-[0_6px_24px_-4px_rgba(255,140,66,0.5)]">
              <div className="flex flex-col items-center">
                <svg viewBox="0 0 40 20" className="w-[44px] h-[22px] mb-0.5">
                  <circle cx="6" cy="10" r="4" fill="white" opacity="0.4" />
                  <circle cx="20" cy="6" r="3" fill="#FF6B9D" opacity="0.7" />
                  <circle cx="34" cy="10" r="4" fill="#A78BFA" opacity="0.4" />
                  <circle cx="14" cy="16" r="2.5" fill="#34D399" opacity="0.6" />
                  <circle cx="28" cy="15" r="2" fill="#FFE066" opacity="0.5" />
                </svg>
                <span className="text-white font-black text-[28px] leading-none drop-shadow-sm" style={{ fontFamily: "'Nunito', system-ui, sans-serif" }}>{levelInfo.level}</span>
              </div>
            </div>
            {/* 级别信息 */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-white font-black text-[22px]" style={{ fontFamily: "'Nunito', system-ui, sans-serif" }}>{levelInfo.level} · {levelInfo.name}</span>
              </div>
              <p className="text-white/70 text-[12px] leading-relaxed line-clamp-2">{levelInfo.description}</p>
              <div className="flex items-center gap-4 mt-3">
                <div className="flex items-center gap-1.5">
                  <div className="w-[18px] h-[18px] rounded-full bg-white/20 flex items-center justify-center">
                    <svg viewBox="0 0 16 16" className="w-[10px] h-[10px]" fill="white"><rect x="2" y="3" width="12" height="10" rx="2" /><rect x="4" y="5.5" width="8" height="1.5" rx="0.75" fill="#9B8DE0" /><rect x="4" y="8.5" width="5" height="1.5" rx="0.75" fill="#9B8DE0" /></svg>
                  </div>
                  <span className="text-white/80 text-[11px] font-bold">{levelInfo.totalUnits} 个 Unit</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-[18px] h-[18px] rounded-full bg-white/20 flex items-center justify-center">
                    <svg viewBox="0 0 16 16" className="w-[10px] h-[10px]" fill="white"><path d="M8 2L9.5 6H14L10.5 8.5L12 13L8 10L4 13L5.5 8.5L2 6H6.5L8 2Z" /></svg>
                  </div>
                  <span className="text-white/80 text-[11px] font-bold">{levelInfo.totalLessons} 节课程</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-[18px] h-[18px] rounded-full bg-[#34D399]/30 flex items-center justify-center">
                    <svg viewBox="0 0 16 16" className="w-[10px] h-[10px]" fill="#34D399"><path d="M6.5 11.5L3 8l1-1 2.5 2.5L12 4l1 1-6.5 6.5z" /></svg>
                  </div>
                  <span className="text-white/80 text-[11px] font-bold">已完成 {completedUnits}/{levelInfo.totalUnits}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Unit 列表 */}
        <div className="flex-1 overflow-y-auto px-8 mt-6 pb-8">
          <h2 className="text-white font-black text-[16px] mb-4" style={{ fontFamily: "'Nunito', system-ui, sans-serif" }}>全部 Unit</h2>
          <div className="flex flex-col gap-3">
            {units.map((unit) => {
              const isLearning = unit.status === "learning"
              const isLocked = unit.status === "locked"
              const isCompleted = unit.status === "completed"

              return (
                <div
                  key={unit.id}
                  onClick={() => onUnitClick?.(unit.id)}
                  className={`rounded-[20px] px-5 py-4 flex items-center gap-4 transition-all duration-200 cursor-pointer hover:scale-[1.01] active:scale-[0.99] ${
                    isLearning
                      ? "bg-[#34D399] shadow-[0_4px_20px_-4px_rgba(52,211,153,0.4)]"
                      : isCompleted
                        ? "bg-white/15 backdrop-blur-sm border border-white/15"
                        : "bg-white/8 border border-white/10"
                  }`}
                >
                  {/* 序号 */}
                  <div className={`w-[42px] h-[42px] rounded-[14px] flex items-center justify-center shrink-0 font-black text-[16px] ${
                    isLearning
                      ? "bg-white/25 text-white"
                      : isCompleted
                        ? "bg-white/15 text-white/80"
                        : "bg-white/8 text-white/30"
                  }`} style={{ fontFamily: "'Nunito', system-ui, sans-serif" }}>
                    {unit.id}
                  </div>

                  {/* 内容 */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`font-bold text-[10px] tracking-wider uppercase ${
                        isLearning ? "text-white/70" : isLocked ? "text-white/25" : "text-white/50"
                      }`}>Unit {unit.id}</span>
                      {isLearning && (
                        <span className="bg-white/25 text-white text-[9px] font-bold rounded-full px-2 py-0.5">正在学习中</span>
                      )}
                      {isCompleted && (
                        <span className="text-[#34D399] text-[9px] font-bold flex items-center gap-0.5">
                          <svg viewBox="0 0 16 16" className="w-[10px] h-[10px]" fill="currentColor"><path d="M6.5 11.5L3 8l1-1 2.5 2.5L12 4l1 1-6.5 6.5z" /></svg>
                          已完成
                        </span>
                      )}
                    </div>
                    <h3 className={`font-black text-[16px] leading-snug mt-0.5 ${
                      isLearning ? "text-white" : isLocked ? "text-white/30" : "text-white/90"
                    }`} style={{ fontFamily: "'Nunito', system-ui, sans-serif" }}>
                      {unit.name}
                    </h3>
                  </div>

                  {/* 右侧信息 */}
                  <div className="shrink-0 flex items-center gap-2">
                    {isLearning && unit.progress && (
                      <span className="text-white/80 text-[12px] font-bold">{unit.progress}</span>
                    )}
                    <span className={`text-[11px] font-bold ${
                      isLearning ? "text-white/60" : isLocked ? "text-white/20" : "text-white/40"
                    }`}>{unit.lessonCount} 课</span>
                    {isLocked ? (
                      <svg viewBox="0 0 16 16" className="w-[14px] h-[14px] text-white/20" fill="currentColor">
                        <path d="M12 7h-.5V5.5C11.5 3.57 9.93 2 8 2S4.5 3.57 4.5 5.5V7H4c-.55 0-1 .45-1 1v5c0 .55.45 1 1 1h8c.55 0 1-.45 1-1V8c0-.55-.45-1-1-1zM8 11.5c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zM10 7H6V5.5C6 4.4 6.9 3.5 8 3.5s2 .9 2 2V7z" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 16 16" className={`w-[14px] h-[14px] ${isLearning ? "text-white/50" : "text-white/30"}`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 3l5 5-5 5" />
                      </svg>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </TabletLayout>
  )
}
