"use client"

import { useState } from "react"
import { TabletLayout } from "@/components/tablet-layout"
import { WhimsicalBackground } from "@/components/whimsical-background"
import { LockedContentModal } from "@/components/modals"
import { Student } from "@/lib/demo-state"

interface CourseMapPageProps {
  student: Student | null
  onLogout: () => void
  onBack?: () => void
  onAddAdvisor?: () => void
  onPreStudy?: () => void
}

type CourseStatus = "locked" | "unlocked" | "learning" | "completed"
type CardType = "prep" | "advisor" | "course"

interface WeekCourse {
  id: number
  type: CardType
  title: string
  subtitle?: string
  level?: string
  status?: CourseStatus
}

const coverImages = [
  "/course-cover-1.png",
  "/course-cover-2.png",
  "/course-cover-3.png",
]

const prepCards: WeekCourse[] = [
  { id: 100, type: "prep", title: "学前准备", subtitle: "完成设备检测和学习环境设置" },
  { id: 101, type: "advisor", title: "添加学习顾问", subtitle: "专属顾问为你答疑解惑" },
]

const courseMapByWeek: { week: number; unit: string; isCurrent: boolean; courses: WeekCourse[] }[] = [
  {
    week: 1, unit: "Unit 1 · Hello World",
    isCurrent: true,
    courses: [
      { id: 1, type: "course", title: "Let's Go to the Beach!", subtitle: "Lesson 1", level: "L2", status: "completed" as CourseStatus },
      { id: 2, type: "course", title: "My Favorite Animals", subtitle: "Lesson 2", level: "L2", status: "learning" as CourseStatus },
      { id: 3, type: "course", title: "Fun at the Park", subtitle: "Lesson 3", level: "L2", status: "unlocked" as CourseStatus },
    ]
  },
  {
    week: 2, unit: "Unit 2 · Colors & Shapes",
    isCurrent: false,
    courses: [
      { id: 4, type: "course", title: "Colorful World", subtitle: "Lesson 1", level: "L2", status: "unlocked" as CourseStatus },
      { id: 5, type: "course", title: "Happy Birthday!", subtitle: "Lesson 2", level: "L2", status: "locked" as CourseStatus },
    ]
  },
  {
    week: 3, unit: "Unit 3 · Yummy Food",
    isCurrent: false,
    courses: [
      { id: 6, type: "course", title: "Delicious Food", subtitle: "Lesson 1", level: "L2", status: "locked" as CourseStatus },
      { id: 7, type: "course", title: "Weather Today", subtitle: "Lesson 2", level: "L2", status: "locked" as CourseStatus },
    ]
  },
  {
    week: 4, unit: "Unit 4 · Let's Play",
    isCurrent: false,
    courses: [
      { id: 8, type: "course", title: "Sports Time", subtitle: "Lesson 1", level: "L2", status: "locked" as CourseStatus },
      { id: 9, type: "course", title: "Shopping Fun", subtitle: "Lesson 2", level: "L2", status: "locked" as CourseStatus },
    ]
  },
  {
    week: 5, unit: "Unit 5 · Art & Music",
    isCurrent: false,
    courses: [
      { id: 10, type: "course", title: "Music & Dance", subtitle: "Lesson 1", level: "L2", status: "locked" as CourseStatus },
      { id: 11, type: "course", title: "Art Class", subtitle: "Lesson 2", level: "L2", status: "locked" as CourseStatus },
    ]
  },
  {
    week: 6, unit: "Unit 6 · Nature Friends",
    isCurrent: false,
    courses: [
      { id: 12, type: "course", title: "Nature Walk", subtitle: "Lesson 1", level: "L2", status: "locked" as CourseStatus },
      { id: 13, type: "course", title: "Pet Friends", subtitle: "Lesson 2", level: "L2", status: "locked" as CourseStatus },
    ]
  },
  {
    week: 7, unit: "Unit 7 · My Life",
    isCurrent: false,
    courses: [
      { id: 14, type: "course", title: "Holiday Fun", subtitle: "Lesson 1", level: "L2", status: "locked" as CourseStatus },
      { id: 15, type: "course", title: "Making Friends", subtitle: "Lesson 2", level: "L2", status: "locked" as CourseStatus },
    ]
  },
  {
    week: 8, unit: "Unit 8 · Final Review",
    isCurrent: false,
    courses: [
      { id: 16, type: "course", title: "Review & Fun", subtitle: "Lesson 1", level: "L2", status: "locked" as CourseStatus },
      { id: 17, type: "course", title: "Final Challenge", subtitle: "Lesson 2", level: "L2", status: "locked" as CourseStatus },
    ]
  },
]

function getStatusStyle(status: CourseStatus) {
  switch (status) {
    case "completed":
      return {
        badgeCls: "bg-[#34D399] text-white",
        badgeText: "已完成 ✅",
        btnCls: "bg-[#34D399] text-white shadow-[0_4px_12px_-3px_rgba(52,211,153,0.4)]",
        btnText: "再学一次 ↻",
        border: "2.5px solid rgba(255,255,255,0.7)",
        cardOpacity: "",
      }
    case "learning":
      return {
        badgeCls: "bg-[#FF7A45] text-white",
        badgeText: "学习中 🔥",
        btnCls: "bg-[#FF7A45] text-white shadow-[0_4px_12px_-3px_rgba(255,122,69,0.4)]",
        btnText: "继续学习 →",
        border: "2.5px solid #FF7A45",
        cardOpacity: "",
      }
    case "unlocked":
      return {
        badgeCls: "bg-[#EEF2FF] text-[#6B4BFF] border border-[#C7D2FE]",
        badgeText: "待学习 ✨",
        btnCls: "bg-[#EEF2FF] text-[#6B4BFF] hover:bg-[#C7D2FE]",
        btnText: "开始学习 →",
        border: "2.5px solid rgba(255,255,255,0.7)",
        cardOpacity: "",
      }
    default:
      return {
        badgeCls: "bg-[#CBD5E1] text-[#475569]",
        badgeText: "未解锁 🔒",
        btnCls: "bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed",
        btnText: "敬请期待",
        border: "2.5px solid rgba(255,255,255,0.5)",
        cardOpacity: "opacity-70 grayscale-[30%]",
      }
  }
}

export function CourseMapPage({ student, onLogout, onBack, onAddAdvisor, onPreStudy }: CourseMapPageProps) {
  const [showLockedModal, setShowLockedModal] = useState(false)
  const [lockedCourseName, setLockedCourseName] = useState("")
  const [completedPrepIds, setCompletedPrepIds] = useState<Set<number>>(new Set())

  const handlePrepComplete = (id: number) => {
    setCompletedPrepIds(prev => new Set(prev).add(id))
  }

  const visiblePrepCards = prepCards.filter(c => !completedPrepIds.has(c.id))

  const handleCourseClick = (status: CourseStatus, title: string) => {
    if (status === "locked") {
      setLockedCourseName(title)
      setShowLockedModal(true)
    }
  }

  const totalCourses = courseMapByWeek.reduce((acc, week) => acc + week.courses.length, 0)
  const completedCourses = courseMapByWeek.reduce((acc, week) =>
    acc + week.courses.filter(c => c.status === "completed").length, 0
  )

  return (
    <TabletLayout noBg>
      <div className="absolute inset-0 bg-main-gradient overflow-hidden" />
      <WhimsicalBackground />

      <div className="relative z-10 h-full flex flex-col font-sans">
        {/* 顶部导航栏 */}
        <header className="flex items-center justify-between px-10 py-8 z-20">
          <div className="flex items-center gap-5">
            <button
              type="button"
              aria-label="返回"
              onClick={onBack || onLogout}
              className="w-[48px] h-[48px] rounded-[18px] bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 active:scale-95 shadow-[0_8px_16px_-6px_rgba(0,0,0,0.1)]"
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex flex-col">
              <h1 className="text-white font-extrabold text-2xl tracking-tight drop-shadow-sm">学习目录</h1>
              <div className="flex items-center gap-2.5 mt-1.5">
                <span className="bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-lg text-white text-xs font-bold border border-white/15 shadow-sm">{student?.name || "Lucky"}</span>
                <span className="bg-gradient-to-r from-[#6B4BFF] to-[#5B3FE0] text-white text-xs font-black px-3 py-1 rounded-lg border border-[#7C5CFF]/30 shadow-[0_4px_12px_-3px_rgba(107,75,255,0.4)]">⭐ L2 级别</span>
                <span className="bg-[#FF7A45]/20 text-[#FFB088] text-xs font-black px-3 py-1 rounded-lg border border-[#FF7A45]/25 shadow-sm">{completedCourses}/{totalCourses} 课时</span>
              </div>
            </div>
          </div>

        </header>

        {/* 学前准备 & 添加学习顾问 — 固定悬浮在顶部，未完成时展示 */}
        {visiblePrepCards.length > 0 && (
          <div className="flex-shrink-0 px-10 pb-4 z-20">
            <div className={`max-w-6xl mx-auto flex gap-5 ${visiblePrepCards.length === 1 ? "max-w-[50%]" : ""}`}>
              {visiblePrepCards.map((card) => {
                const isPrep = card.type === "prep"
                return (
                  <div
                    key={card.id}
                    className="flex-1 rounded-[22px] overflow-hidden cursor-pointer group flex items-center gap-5 hover:-translate-y-0.5"
                    style={{
                      backgroundColor: isPrep ? "#FFF8F0" : "#F0F7FF",
                      border: "2.5px solid rgba(255,255,255,0.7)",
                      boxShadow: "0 6px 22px -4px rgba(0,0,0,0.1)",
                      transition: "transform 400ms cubic-bezier(0.16,1,0.3,1), box-shadow 400ms cubic-bezier(0.16,1,0.3,1)",
                    }}
                  >
                    <div
                      className={`w-[100px] h-[100px] shrink-0 ml-4 my-4 rounded-[16px] flex items-center justify-center ${isPrep ? "bg-[#FFEDD5]" : "bg-[#DBEAFE]"}`}
                    >
                      {isPrep ? (
                        <svg viewBox="0 0 64 64" className="w-[52px] h-[52px]">
                          <rect x="14" y="12" width="36" height="44" rx="8" fill="#FFB347" />
                          <rect x="20" y="20" width="24" height="4" rx="2" fill="white" opacity="0.8" />
                          <rect x="20" y="28" width="16" height="4" rx="2" fill="white" opacity="0.6" />
                          <circle cx="44" cy="44" r="10" fill="#FF7A45" />
                          <path d="M40 44 L43 47 L48 41" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 64 64" className="w-[52px] h-[52px]">
                          <circle cx="32" cy="24" r="12" fill="#60A5FA" /><ellipse cx="32" cy="52" rx="18" ry="10" fill="#60A5FA" />
                          <circle cx="32" cy="24" r="8" fill="#BFDBFE" /><circle cx="28" cy="22" r="2" fill="#1E3A5F" /><circle cx="36" cy="22" r="2" fill="#1E3A5F" />
                          <path d="M29 28 Q32 31 35 28" stroke="#1E3A5F" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                          <circle cx="46" cy="18" r="8" fill="#34D399" /><path d="M43 18 L45 20 L49 16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1 pr-5 py-4 flex flex-col gap-1.5">
                      <h3 className="text-[#0F172A] font-extrabold text-[17px] leading-snug">{card.title}</h3>
                      <p className="text-[#94A3B8] text-[12px] font-medium leading-snug">{card.subtitle}</p>
                      <button
                          type="button"
                          onClick={() => isPrep ? onPreStudy?.() : onAddAdvisor?.()}
                          className={`w-fit px-6 py-2 rounded-full font-bold text-[12px] text-white active:scale-[0.97] outline-none mt-1 ${isPrep ? "bg-[#FFB347] shadow-[0_4px_12px_-3px_rgba(255,179,71,0.4)]" : "bg-[#60A5FA] shadow-[0_4px_12px_-3px_rgba(96,165,250,0.4)]"}`}
                          style={{ transition: "all 200ms cubic-bezier(0.16,1,0.3,1)" }}
                        >
                          {isPrep ? "开始准备 ✨" : "添加顾问 💬"}
                        </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* 课程列表区 - 按周展示 */}
        <div className="flex-1 overflow-y-auto px-10 pb-20 hide-scrollbar scroll-smooth">
          <div className="max-w-6xl mx-auto space-y-6">

            {courseMapByWeek.map((weekData) => (
              <div
                key={weekData.week}
                className={`rounded-[28px] p-6 border transition-all duration-500 ${
                  weekData.isCurrent
                    ? "bg-white/[0.18] backdrop-blur-md border-white/40 ring-2 ring-white/15"
                    : "bg-white/[0.07] backdrop-blur-sm border-white/[0.1]"
                }`}
                style={{ boxShadow: weekData.isCurrent ? "0 12px 40px -10px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.1)" : "0 4px 16px -6px rgba(0,0,0,0.06)" }}
              >
                {/* 周标题 */}
                <div className="flex items-center gap-4 mb-5">
                  <div className={`px-4 py-1.5 rounded-xl text-[15px] font-black tracking-tight border shadow-sm ${
                    weekData.isCurrent
                      ? "bg-gradient-to-r from-[#FF7A45] to-[#FF5722] text-white border-[#EA580C]/20 shadow-[0_4px_12px_-4px_rgba(255,87,34,0.5)]"
                      : "bg-white/10 text-white/50 border-white/10"
                  }`}>
                    第 {weekData.week} 周
                  </div>
                  <span className={`text-[13px] font-bold ${weekData.isCurrent ? "text-white/70" : "text-white/35"}`}>{weekData.unit}</span>
                  {weekData.isCurrent && (
                    <span className="bg-[#FF7A45]/15 text-[#FFB088] text-xs font-bold px-2.5 py-1 rounded-full border border-[#FF7A45]/20">🔥 当前进度</span>
                  )}
                  <div className={`flex-1 h-[1px] rounded-full ${weekData.isCurrent ? "bg-white/15" : "bg-white/5"}`} />
                  <span className={`text-sm font-bold px-3 py-1 rounded-lg border ${weekData.isCurrent ? "text-white/70 bg-white/10 border-white/15" : "text-white/40 bg-white/5 border-white/5"}`}>
                    <span className={weekData.isCurrent ? "text-white/90" : "text-white/50"}>{weekData.courses.filter(c => c.status === "completed").length}</span> / {weekData.courses.filter(c => c.type === "course").length}
                  </span>
                </div>

                {/* 课程卡片行 — 和首页课程卡片风格一致 */}
                <div className={`flex gap-5 ${weekData.courses.length > 3 ? "overflow-x-auto hide-scrollbar pb-2" : ""}`} style={weekData.courses.length > 3 ? { scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch" } : undefined}>
                  {weekData.courses.map((course, ci) => {
                    const isCur = weekData.isCurrent
                    const dimCls = isCur ? "" : "opacity-75 saturate-[0.7]"
                    const baseCls = `w-[260px] shrink-0 rounded-[22px] overflow-hidden cursor-pointer group flex flex-col snap-start ${dimCls}`
                    const baseSty: React.CSSProperties = { transition: "transform 400ms cubic-bezier(0.16,1,0.3,1), box-shadow 400ms cubic-bezier(0.16,1,0.3,1)" }

                    const s = getStatusStyle(course.status!)
                    const isLearning = course.status === "learning"
                    const isLocked = course.status === "locked"
                    const courseOnly = weekData.courses.filter(c => c.type === "course")
                    const courseIdx = courseOnly.indexOf(course)
                    const coverImg = coverImages[courseIdx >= 0 ? courseIdx % coverImages.length : ci % coverImages.length]
                    const shadow = isLearning
                      ? "0 0 0 2.5px rgba(255,122,69,0.5), 0 8px 28px -4px rgba(255,122,69,0.25), 0 4px 12px -2px rgba(0,0,0,0.08)"
                      : "0 6px 22px -4px rgba(0,0,0,0.1)"

                    return (
                      <div
                        key={course.id}
                        onClick={() => handleCourseClick(course.status!, course.title)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); handleCourseClick(course.status!, course.title) } }}
                        className={`${baseCls} ${s.cardOpacity} ${isLocked ? "" : "hover:-translate-y-1"}`}
                        style={{ ...baseSty, boxShadow: shadow, border: s.border, backgroundColor: isLocked ? "rgba(255,255,255,0.6)" : "white" }}
                      >
                        <div className="mx-3.5 mt-3.5 rounded-[16px] overflow-hidden relative" style={{ aspectRatio: "4/3" }}>
                          <img src={coverImg} alt={course.title} className="w-full h-full object-cover" />
                          {isLocked && (
                            <div className="absolute inset-0 bg-[#0F172A]/40 backdrop-blur-[2px] flex items-center justify-center">
                              <div className="w-10 h-10 rounded-xl bg-white/90 flex items-center justify-center shadow-lg">
                                <svg className="w-5 h-5 text-[#475569]" viewBox="0 0 24 24" fill="currentColor">
                                  <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
                                </svg>
                              </div>
                            </div>
                          )}
                        </div>
                        <div className="px-4 pt-3.5 pb-4 flex flex-col gap-1.5 flex-1">
                          <div className="flex items-center gap-2">
                            <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${s.badgeCls}`}>
                              {isLearning && <span className="w-[5px] h-[5px] rounded-full bg-white imp-pulse-soft" />}
                              {s.badgeText}
                            </div>
                            <div className="bg-[#F8FAFC] text-[#6B4BFF] font-extrabold text-[10px] px-2.5 py-1 rounded-full border border-[#E2E8F0]">⭐ {course.level}</div>
                          </div>
                          {course.subtitle && <p className="text-[#94A3B8] text-[10px] font-bold tracking-wider uppercase">{course.subtitle}</p>}
                          <h3 className="text-[#0F172A] font-extrabold text-[15px] leading-snug line-clamp-2">{course.title}</h3>
                          <button
                            type="button"
                            disabled={isLocked}
                            className={`w-full py-2.5 rounded-full font-bold text-[12px] active:scale-[0.97] outline-none mt-auto ${s.btnCls}`}
                            style={{ transition: "all 200ms cubic-bezier(0.16,1,0.3,1)" }}
                          >
                            {s.btnText}
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 底部 Logo */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2.5 opacity-90 backdrop-blur-md bg-white/10 px-5 py-2 rounded-full border border-white/20 shadow-sm z-20">
          <div className="w-[26px] h-[26px] rounded-full overflow-hidden shadow-inner">
            <svg viewBox="0 0 32 32" className="w-full h-full">
              <circle cx="16" cy="16" r="16" fill="#FFE0BD" />
              <ellipse cx="16" cy="10" rx="10" ry="8" fill="#C45C26" />
              <circle cx="11" cy="16" r="2" fill="#333" />
              <circle cx="21" cy="16" r="2" fill="#333" />
              <path d="M12 21 Q16 24 20 21" stroke="#E57373" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            </svg>
          </div>
          <span className="text-white font-bold tracking-wide text-sm">StarLearn · Luna口语</span>
        </div>
      </div>

      <LockedContentModal
        isOpen={showLockedModal}
        onClose={() => setShowLockedModal(false)}
        contentName={lockedCourseName}
      />
    </TabletLayout>
  )
}
