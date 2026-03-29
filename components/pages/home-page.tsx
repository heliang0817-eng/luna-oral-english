"use client"

import { useState, useRef, useEffect } from "react"
import { TabletLayout } from "@/components/tablet-layout"
import { WhimsicalBackground } from "@/components/whimsical-background"

interface HomePageProps {
  onViewCourseMap?: () => void
  onViewProfile?: () => void
  onAddAdvisor?: () => void
  onPreStudy?: () => void
  onCourseClick?: () => void
  isPurchasedUser?: boolean
  showWelcome?: boolean
  onWelcomeDone?: () => void
  showGuide?: boolean
  onGuideDone?: () => void
  onGuidePreStudy?: () => void
  onGuideAddAdvisor?: () => void
}

type CourseStatus = "locked" | "unlocked" | "learning" | "completed"

type CardType = "prep" | "advisor" | "course"

interface WeekCard {
  id: number
  type: CardType
  title: string
  subtitle: string
  level?: string
  status?: CourseStatus
}

const weekCards: WeekCard[] = [
  { id: 0, type: "prep", title: "学前准备", subtitle: "完成设备检测和学习环境设置" },
  { id: 1, type: "advisor", title: "添加学习顾问", subtitle: "专属顾问为你答疑解惑" },
  { id: 4, type: "course", title: "A Fun Day", subtitle: "Unit 1 · Lesson 4", level: "L2", status: "completed" as CourseStatus },
  { id: 2, type: "course", title: "Let's Go to the Beach!", subtitle: "Unit 1 · Lesson 1", level: "L2", status: "learning" as CourseStatus },
  { id: 3, type: "course", title: "I Like Fishing!", subtitle: "Unit 1 · Lesson 2", level: "L2", status: "unlocked" as CourseStatus },
]

const trialCourses = [
  { id: 1, title: "Hello, World!", level: "体验课", status: "unlocked" as CourseStatus, desc: "认识新朋友" },
  { id: 2, title: "Colors Around Us", level: "体验课", status: "locked" as CourseStatus, desc: "探索色彩世界" },
]

const courseImages: Record<number, string> = {
  2: "/course-cover-1.png",
  3: "/course-cover-2.png",
  4: "/course-cover-3.png",
}

const avatarOptions = [
  { id: "bear", label: "🐻", bg: "#FEF3C7" },
  { id: "cat", label: "🐱", bg: "#FCE7F3" },
  { id: "dog", label: "🐶", bg: "#DBEAFE" },
  { id: "rabbit", label: "🐰", bg: "#F3E8FF" },
  { id: "panda", label: "🐼", bg: "#D1FAE5" },
  { id: "fox", label: "🦊", bg: "#FFEDD5" },
  { id: "lion", label: "🦁", bg: "#FEF9C3" },
  { id: "penguin", label: "🐧", bg: "#E0E7FF" },
]

export function HomePage({
  onViewCourseMap,
  onViewProfile,
  onAddAdvisor,
  onPreStudy,
  onCourseClick,
  isPurchasedUser = true,
  showWelcome = false,
  onWelcomeDone,
  showGuide = false,
  onGuideDone,
  onGuidePreStudy,
  onGuideAddAdvisor,
}: HomePageProps) {
  const [showPurchased] = useState(isPurchasedUser)
  const [welcomeVisible, setWelcomeVisible] = useState(showWelcome)
  const [welcomeName, setWelcomeName] = useState("")
  const [selectedAvatar, setSelectedAvatar] = useState("bear")
  const [grade, setGrade] = useState("二年级")
  const [gradeOpen, setGradeOpen] = useState(false)
  const gradeRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const prepCardRef = useRef<HTMLDivElement>(null)
  const advisorCardRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [guideStep, setGuideStep] = useState<0 | 1 | 2>(showGuide && !showWelcome ? 1 : 0)
  const [spotlightRect, setSpotlightRect] = useState<{ x: number; y: number; w: number; h: number } | null>(null)

  useEffect(() => {
    if (guideStep === 0) { setSpotlightRect(null); return }
    let cancelled = false
    const measure = () => {
      if (cancelled) return
      const target = guideStep === 1 ? prepCardRef.current : advisorCardRef.current
      const container = containerRef.current
      if (!target || !container) { setTimeout(measure, 100); return }
      const cRect = container.getBoundingClientRect()
      const tRect = target.getBoundingClientRect()
      if (tRect.width === 0) { setTimeout(measure, 100); return }
      const pad = 8
      setSpotlightRect({
        x: tRect.left - cRect.left - pad,
        y: tRect.top - cRect.top - pad,
        w: tRect.width + pad * 2,
        h: tRect.height + pad * 2,
      })
    }
    setTimeout(measure, 80)
    return () => { cancelled = true }
  }, [guideStep])
  const gradeOptions = ["一年级", "二年级", "三年级", "四年级", "五年级", "六年级"]

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (gradeRef.current && !gradeRef.current.contains(e.target as Node)) setGradeOpen(false)
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    let isDown = false
    let startX = 0
    let scrollLeft = 0
    let moved = false

    const onMouseDown = (e: MouseEvent) => {
      isDown = true
      moved = false
      startX = e.pageX - el.offsetLeft
      scrollLeft = el.scrollLeft
      el.style.cursor = "grabbing"
      el.style.scrollSnapType = "none"
    }
    const onMouseLeave = () => {
      if (!isDown) return
      isDown = false
      el.style.cursor = "grab"
      el.style.scrollSnapType = "x mandatory"
    }
    const onMouseUp = () => {
      if (!isDown) return
      isDown = false
      el.style.cursor = "grab"
      el.style.scrollSnapType = "x mandatory"
    }
    const onMouseMove = (e: MouseEvent) => {
      if (!isDown) return
      e.preventDefault()
      const x = e.pageX - el.offsetLeft
      const walk = (x - startX) * 1.5
      if (Math.abs(walk) > 3) moved = true
      el.scrollLeft = scrollLeft - walk
    }
    const onClick = (e: MouseEvent) => {
      if (moved) e.stopPropagation()
    }

    el.style.cursor = "grab"
    el.addEventListener("mousedown", onMouseDown)
    el.addEventListener("mouseleave", onMouseLeave)
    el.addEventListener("mouseup", onMouseUp)
    el.addEventListener("mousemove", onMouseMove)
    el.addEventListener("click", onClick, true)
    return () => {
      el.removeEventListener("mousedown", onMouseDown)
      el.removeEventListener("mouseleave", onMouseLeave)
      el.removeEventListener("mouseup", onMouseUp)
      el.removeEventListener("mousemove", onMouseMove)
      el.removeEventListener("click", onClick, true)
    }
  }, [showPurchased])

  return (
    <TabletLayout noBg>
      <div
        ref={containerRef}
        className="h-full w-full relative overflow-hidden bg-main-gradient"
        style={{ fontFamily: "'Nunito', 'SF Pro Rounded', system-ui, sans-serif" }}
      >
        <WhimsicalBackground />

        {/* ===== TOP NAVIGATION ===== */}
        <div className="absolute top-0 left-0 right-0 h-[112px] flex items-end justify-between px-16 pb-2 z-20 imp-fade-up">
          <div className="flex items-center gap-3">
            {/* Avatar — clickable to profile */}
            <button type="button" onClick={onViewProfile} className="w-[50px] h-[50px] rounded-full overflow-hidden border-[2.5px] border-white/30 flex-shrink-0 shadow-[0_4px_16px_-4px_rgba(0,0,0,0.2)] outline-none hover:scale-105 active:scale-95 transition-transform">
              <svg viewBox="0 0 56 56" className="w-full h-full">
                <circle cx="28" cy="28" r="28" fill="#FFB347" />
                <ellipse cx="16" cy="14" rx="8" ry="7" fill="#FFB347" /><ellipse cx="40" cy="14" rx="8" ry="7" fill="#FFB347" />
                <ellipse cx="16" cy="14" rx="5" ry="4.5" fill="#FFE0BD" /><ellipse cx="40" cy="14" rx="5" ry="4.5" fill="#FFE0BD" />
                <circle cx="28" cy="28" r="18" fill="#FFB347" />
                <ellipse cx="22" cy="27" rx="4" ry="4.5" fill="white" /><ellipse cx="34" cy="27" rx="4" ry="4.5" fill="white" />
                <circle cx="22.5" cy="28" r="2.5" fill="#333" /><circle cx="34.5" cy="28" r="2.5" fill="#333" />
                <circle cx="21.5" cy="26.5" r="0.9" fill="white" /><circle cx="33.5" cy="26.5" r="0.9" fill="white" />
                <ellipse cx="28" cy="33" rx="3.5" ry="2.5" fill="#E8A090" />
                <path d="M25 35.5 Q28 38.5 31 35.5" stroke="#333" strokeWidth="1.8" fill="none" strokeLinecap="round" />
              </svg>
            </button>
            {/* Name + grade row + stars */}
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-2">
                <span className="text-white font-extrabold text-[15px] leading-none drop-shadow-sm">{showPurchased ? "小明" : "访客"}</span>
                <div className="flex items-center gap-1 bg-white/15 rounded-full px-2 py-0.5 border border-white/15">
                  <svg className="w-[12px] h-[12px]" viewBox="0 0 24 24" fill="#FFD89B"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" /></svg>
                  <span className="text-white/80 font-bold text-[10px]">999</span>
                </div>
              </div>
              <div className="relative" ref={gradeRef}>
                <button
                  type="button"
                  onClick={() => setGradeOpen(o => !o)}
                  className="flex items-center gap-1 text-white/60 hover:text-white/80 transition-colors outline-none"
                >
                  <span className="font-semibold text-[11px]">{grade}</span>
                  <svg className={`w-3 h-3 transition-transform duration-200 ${gradeOpen ? "rotate-180" : ""}`} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" /></svg>
                </button>
                {gradeOpen && (
                  <div className="absolute top-full left-0 mt-1.5 bg-white rounded-[14px] shadow-[0_8px_30px_-6px_rgba(0,0,0,0.2)] border border-black/5 overflow-hidden z-50 min-w-[80px]" style={{ animation: "imp-scale-in 150ms cubic-bezier(0.16,1,0.3,1)" }}>
                    {gradeOptions.map(g => (
                      <button key={g} type="button" onClick={() => { setGrade(g); setGradeOpen(false); }} className={`w-full px-4 py-2 text-left text-[12px] font-bold transition-colors outline-none ${g === grade ? "bg-[#EEF2FF] text-[#6B4BFF]" : "text-[#334155] hover:bg-[#F8FAFC]"}`}>{g}</button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 imp-fade-up imp-stagger-2">
            {/* 学习目录 — warm yellow */}
            <button type="button" onClick={onViewCourseMap} className="flex flex-col items-center gap-1.5 group outline-none">
              <div className="w-[48px] h-[48px] rounded-full flex items-center justify-center bg-[#FFD93D] group-hover:scale-110 transition-all duration-200 active:scale-95 shadow-[0_4px_12px_-2px_rgba(255,217,61,0.5)]">
                <svg className="w-[22px] h-[22px]" viewBox="0 0 32 32" fill="none">
                  <rect x="4" y="6" width="24" height="20" rx="4" fill="#FF8C42" />
                  <rect x="7" y="9" width="18" height="3" rx="1.5" fill="white" opacity="0.9" />
                  <rect x="7" y="14" width="12" height="3" rx="1.5" fill="white" opacity="0.7" />
                  <rect x="7" y="19" width="15" height="3" rx="1.5" fill="white" opacity="0.5" />
                </svg>
              </div>
              <span className="text-[9px] font-bold text-white/70">学习目录</span>
            </button>
            {/* 常见问题 — mint green */}
            <button type="button" className="flex flex-col items-center gap-1.5 group outline-none">
              <div className="w-[48px] h-[48px] rounded-full flex items-center justify-center bg-[#A8E6CF] group-hover:scale-110 transition-all duration-200 active:scale-95 shadow-[0_4px_12px_-2px_rgba(168,230,207,0.5)]">
                <svg className="w-[22px] h-[22px]" viewBox="0 0 32 32" fill="none">
                  <circle cx="16" cy="16" r="12" fill="#2ECC71" />
                  <circle cx="16" cy="14" r="2.5" fill="white" />
                  <rect x="14" y="18" width="4" height="6" rx="2" fill="white" />
                </svg>
              </div>
              <span className="text-[9px] font-bold text-white/70">常见问题</span>
            </button>
            {/* 学习指南 — soft pink */}
            <button type="button" className="flex flex-col items-center gap-1.5 group outline-none">
              <div className="w-[48px] h-[48px] rounded-full flex items-center justify-center bg-[#FFB6C1] group-hover:scale-110 transition-all duration-200 active:scale-95 shadow-[0_4px_12px_-2px_rgba(255,182,193,0.5)]">
                <svg className="w-[22px] h-[22px]" viewBox="0 0 32 32" fill="none">
                  <circle cx="16" cy="14" r="10" fill="#FF6B9D" />
                  <path d="M12 13 L16 8 L20 13" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <rect x="14.5" y="13" width="3" height="7" rx="1.5" fill="white" />
                  <circle cx="16" cy="26" r="2" fill="#FF6B9D" />
                </svg>
              </div>
              <span className="text-[9px] font-bold text-white/70">学习指南</span>
            </button>
          </div>
        </div>

        {/* ===== MAIN CONTENT ===== */}
        <div className="absolute top-[120px] left-0 right-0 bottom-[48px] flex flex-col z-10 px-16 justify-center gap-6 min-w-0 overflow-hidden">
          {showPurchased ? (
            <>
              {/* 本周课程 — container with 4 cards */}
              <div
                className="shrink-0 min-w-0 overflow-hidden bg-white/[0.12] backdrop-blur-sm rounded-[28px] border border-white/[0.15] p-6 imp-fade-up imp-stagger-1"
                style={{ boxShadow: "0 8px 32px -8px rgba(0,0,0,0.08)" }}
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <h2 className="text-white text-[18px] font-extrabold tracking-tight drop-shadow-sm">本周课程</h2>
                    <div className="flex items-center gap-1 bg-white/15 rounded-full px-2.5 py-1 border border-white/10">
                      <span className="text-[10px] text-white/70 font-bold">5项</span>
                    </div>
                  </div>
                  <button type="button" onClick={onViewCourseMap} className="group flex items-center gap-1 text-white/50 text-[12px] font-bold hover:text-white/80 transition-colors outline-none bg-white/10 rounded-full px-4 py-1.5 border border-white/10 hover:bg-white/20">
                    查看全部
                    <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" viewBox="0 0 24 24" fill="currentColor"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" /></svg>
                  </button>
                </div>

                {/* Scrollable cards — uniform size, horizontal drag scroll */}
                <div ref={scrollRef} className="flex items-stretch gap-5 pb-2 min-w-0 select-none hide-scrollbar" style={{ overflowX: "scroll", overflowY: "hidden", scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch" }}>
                  {weekCards.map((card, i) => {
                    const isLearning = card.type === "course" && card.status === "learning"
                    const shadow = isLearning
                      ? "0 0 0 2.5px rgba(255,122,69,0.5), 0 8px 28px -4px rgba(255,122,69,0.25), 0 4px 12px -2px rgba(0,0,0,0.08)"
                      : "0 6px 22px -4px rgba(0,0,0,0.1)"
                    const hoverShadow = isLearning
                      ? "0 0 0 2.5px rgba(255,122,69,0.6), 0 16px 40px -6px rgba(255,122,69,0.3), 0 8px 20px -4px rgba(0,0,0,0.1)"
                      : "0 14px 36px -6px rgba(0,0,0,0.18)"
                    const cardCls = "w-[260px] shrink-0 rounded-[22px] overflow-hidden cursor-pointer group imp-scale-in flex flex-col snap-start"
                    const cardSty: React.CSSProperties = {
                      animationDelay: `${i * 60}ms`,
                      transition: "transform 400ms cubic-bezier(0.16,1,0.3,1), box-shadow 400ms cubic-bezier(0.16,1,0.3,1)",
                      boxShadow: shadow,
                      border: isLearning ? "2.5px solid #FF7A45" : "2.5px solid rgba(255,255,255,0.7)",
                    }
                    const onE = (e: React.MouseEvent<HTMLDivElement>) => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = hoverShadow; }
                    const onL = (e: React.MouseEvent<HTMLDivElement>) => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = shadow; }

                    if (card.type === "prep") {
                      return (
                        <div ref={prepCardRef} key={card.id} className={`${cardCls} bg-[#FFF8F0]`} style={{ ...cardSty, position: "relative", zIndex: guideStep === 1 ? 60 : undefined }} onMouseEnter={onE} onMouseLeave={onL}>
                          <div className="mx-3.5 mt-3.5 rounded-[16px] flex items-center justify-center bg-[#FFEDD5]" style={{ aspectRatio: "4/3" }}>
                            <svg viewBox="0 0 64 64" className="w-[72px] h-[72px]">
                              <rect x="14" y="12" width="36" height="44" rx="8" fill="#FFB347" />
                              <rect x="20" y="20" width="24" height="4" rx="2" fill="white" opacity="0.8" />
                              <rect x="20" y="28" width="16" height="4" rx="2" fill="white" opacity="0.6" />
                              <circle cx="44" cy="44" r="10" fill="#FF7A45" />
                              <path d="M40 44 L43 47 L48 41" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                            </svg>
                          </div>
                          <div className="px-4 pt-3.5 pb-4 flex flex-col gap-1.5 flex-1">
                            <h3 className="text-[#0F172A] font-extrabold text-[15px] leading-snug">{card.title}</h3>
                            <p className="text-[#94A3B8] text-[11px] font-medium leading-snug">{card.subtitle}</p>
                            <button type="button" onClick={() => onPreStudy?.()} className="w-full py-2.5 rounded-full font-bold text-[12px] bg-[#FFB347] text-white active:scale-[0.97] outline-none mt-auto shadow-[0_4px_12px_-3px_rgba(255,179,71,0.4)]" style={{ transition: "all 200ms cubic-bezier(0.16,1,0.3,1)" }}>开始准备 ✨</button>
                          </div>
                        </div>
                      )
                    }

                    if (card.type === "advisor") {
                      return (
                        <div ref={advisorCardRef} key={card.id} className={`${cardCls} bg-[#F0F7FF]`} style={{ ...cardSty, position: "relative", zIndex: guideStep === 2 ? 60 : undefined }} onMouseEnter={onE} onMouseLeave={onL}>
                          <div className="mx-3.5 mt-3.5 rounded-[16px] flex items-center justify-center bg-[#DBEAFE]" style={{ aspectRatio: "4/3" }}>
                            <svg viewBox="0 0 64 64" className="w-[72px] h-[72px]">
                              <circle cx="32" cy="24" r="12" fill="#60A5FA" /><ellipse cx="32" cy="52" rx="18" ry="10" fill="#60A5FA" />
                              <circle cx="32" cy="24" r="8" fill="#BFDBFE" /><circle cx="28" cy="22" r="2" fill="#1E3A5F" /><circle cx="36" cy="22" r="2" fill="#1E3A5F" />
                              <path d="M29 28 Q32 31 35 28" stroke="#1E3A5F" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                              <circle cx="46" cy="18" r="8" fill="#34D399" /><path d="M43 18 L45 20 L49 16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                            </svg>
                          </div>
                          <div className="px-4 pt-3.5 pb-4 flex flex-col gap-1.5 flex-1">
                            <h3 className="text-[#0F172A] font-extrabold text-[15px] leading-snug">{card.title}</h3>
                            <p className="text-[#94A3B8] text-[11px] font-medium leading-snug">{card.subtitle}</p>
                            <button type="button" onClick={() => onAddAdvisor?.()} className="w-full py-2.5 rounded-full font-bold text-[12px] bg-[#60A5FA] text-white active:scale-[0.97] outline-none mt-auto shadow-[0_4px_12px_-3px_rgba(96,165,250,0.4)]" style={{ transition: "all 200ms cubic-bezier(0.16,1,0.3,1)" }}>添加顾问 💬</button>
                          </div>
                        </div>
                      )
                    }

                    const isCompleted = card.status === "completed"
                    const statusBg = isCompleted
                      ? "bg-[#34D399] text-white"
                      : isLearning ? "bg-[#FF7A45] text-white" : "bg-[#EEF2FF] text-[#6B4BFF] border border-[#C7D2FE]"
                    const statusText = isCompleted ? "已完成 ✅" : isLearning ? "学习中 🔥" : "待学习 ✨"
                    const btnClass = isCompleted
                      ? "bg-[#34D399] text-white shadow-[0_4px_12px_-3px_rgba(52,211,153,0.4)]"
                      : isLearning
                        ? "bg-[#FF7A45] text-white shadow-[0_4px_12px_-3px_rgba(255,122,69,0.4)]"
                        : "bg-[#EEF2FF] text-[#6B4BFF] hover:bg-[#C7D2FE]"
                    const btnText = isCompleted ? "再学一次 ↻" : isLearning ? "继续学习 →" : "开始学习 →"

                    return (
                      <div key={card.id} className={`${cardCls} bg-white`} style={cardSty} onMouseEnter={onE} onMouseLeave={onL}>
                        <div className="mx-3.5 mt-3.5 rounded-[16px] overflow-hidden" style={{ aspectRatio: "4/3" }}>
                          <img src={courseImages[card.id]} alt={card.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="px-4 pt-3.5 pb-4 flex flex-col gap-1.5 flex-1">
                          <div className="flex items-center gap-2">
                            <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${statusBg}`}>
                              {isLearning && <span className="w-[5px] h-[5px] rounded-full bg-white imp-pulse-soft" />}
                              {statusText}
                            </div>
                            <div className="bg-[#F8FAFC] text-[#6B4BFF] font-extrabold text-[10px] px-2.5 py-1 rounded-full border border-[#E2E8F0]">⭐ {card.level}</div>
                          </div>
                          <p className="text-[#94A3B8] text-[10px] font-bold tracking-wider uppercase">{card.subtitle}</p>
                          <h3 className="text-[#0F172A] font-extrabold text-[15px] leading-snug">{card.title}</h3>
                          <button type="button" onClick={() => onCourseClick?.()} className={`w-full py-2.5 rounded-full font-bold text-[12px] active:scale-[0.97] outline-none mt-auto ${btnClass}`} style={{ transition: "all 200ms cubic-bezier(0.16,1,0.3,1)" }}>{btnText}</button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Marketing section — taller and more spacious */}
              <div className="flex gap-5 shrink-0 imp-fade-up" style={{ animationDelay: "360ms", height: "clamp(120px, 16vh, 150px)" }}>
                {/* Promo card */}
                <div
                  className="flex-[1.6] bg-white/95 backdrop-blur-xl rounded-[24px] px-7 py-5 flex items-center relative overflow-hidden group cursor-pointer border-2 border-white/50"
                  style={{ transition: "all 400ms cubic-bezier(0.16,1,0.3,1)", boxShadow: "0 6px 24px -6px rgba(0,0,0,0.1)", borderRadius: "24px 24px 32px 16px" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 16px 40px -8px rgba(0,0,0,0.15)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 6px 24px -6px rgba(0,0,0,0.1)"; }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FFF5F0]/80 via-white/40 to-transparent pointer-events-none" />
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-80 group-hover:scale-110 group-hover:rotate-3" style={{ transition: "all 500ms cubic-bezier(0.16,1,0.3,1)" }}>
                    <svg viewBox="0 0 72 72" className="w-[68px] h-[68px]">
                      <rect x="12" y="26" width="48" height="38" rx="8" fill="#F2CC8F" />
                      <rect x="28" y="26" width="16" height="38" fill="#E8BA78" />
                      <rect x="6" y="16" width="60" height="16" rx="6" fill="#FF7A45" />
                      <path d="M36 16 Q26 4 16 16" stroke="#FF7A45" strokeWidth="4" strokeLinecap="round" fill="none" />
                      <path d="M36 16 Q46 4 56 16" stroke="#FF7A45" strokeWidth="4" strokeLinecap="round" fill="none" />
                      <circle cx="36" cy="24" r="4" fill="#FFE4D6" />
                    </svg>
                  </div>
                  <div className="relative z-10 flex flex-col justify-center">
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <span className="bg-gradient-to-r from-[#FF7A45] to-[#FF5722] text-white text-[10px] font-bold px-2.5 py-[3px] rounded-full shadow-sm">🎉 限时</span>
                      <h3 className="text-[#0F172A] text-[15px] font-extrabold">续费享 8 折优惠</h3>
                    </div>
                    <p className="text-[#64748B] font-medium text-[12px] mb-3">老学员专属，续费L3课程立减200元</p>
                    <button type="button" className="bg-gradient-to-r from-[#FF7A45] to-[#FF5722] text-white px-5 py-2 rounded-full text-[12px] font-bold w-fit shadow-[0_4px_16px_-4px_rgba(255,87,34,0.45)] active:scale-[0.97] outline-none hover:shadow-[0_8px_24px_-4px_rgba(255,87,34,0.55)]" style={{ transition: "all 200ms cubic-bezier(0.16,1,0.3,1)" }}>
                      立即续费 →
                    </button>
                  </div>
                </div>

                {/* Invite card */}
                <div
                  className="flex-1 bg-white/95 backdrop-blur-xl rounded-[24px] px-7 py-5 flex flex-col justify-center border-2 border-white/50 cursor-pointer group relative overflow-hidden"
                  style={{ transition: "all 400ms cubic-bezier(0.16,1,0.3,1)", boxShadow: "0 6px 24px -6px rgba(0,0,0,0.1)", borderRadius: "24px 24px 16px 32px" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 16px 40px -8px rgba(0,0,0,0.15)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 6px 24px -6px rgba(0,0,0,0.1)"; }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#EEF2FF]/80 via-white/40 to-transparent pointer-events-none" />
                  <div className="absolute right-5 bottom-3 text-[36px] opacity-60 group-hover:scale-110 group-hover:-rotate-6" style={{ transition: "all 500ms cubic-bezier(0.16,1,0.3,1)" }}>🤝</div>
                  <h3 className="text-[#0F172A] text-[15px] font-extrabold mb-1 relative z-10">邀请好友</h3>
                  <p className="text-[#64748B] font-medium text-[12px] mb-3 relative z-10">邀请 1 人得 30 天会员</p>
                  <button type="button" className="bg-[#6B7BFF] text-white px-5 py-2 rounded-full text-[12px] font-bold w-fit shadow-[0_4px_16px_-4px_rgba(107,123,255,0.4)] active:scale-[0.97] outline-none relative z-10 hover:bg-[#5C6BC0]" style={{ transition: "all 200ms cubic-bezier(0.16,1,0.3,1)" }}>
                    立即邀请 →
                  </button>
                </div>
              </div>
            </>
          ) : (
            /* 未购买用户 */
            <>
              <div className="flex gap-6 flex-1 min-h-0 imp-fade-up imp-stagger-1">
                <div className="flex-[1.2] bg-white/95 backdrop-blur-xl border-2 border-white/50 rounded-[28px] p-6 flex flex-col relative overflow-hidden" style={{ boxShadow: "0 8px 32px -8px rgba(0,0,0,0.12)", borderRadius: "28px 28px 36px 16px" }}>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/50 via-transparent to-transparent pointer-events-none" />
                  <div className="flex items-center justify-between mb-4 shrink-0 relative z-10">
                    <h2 className="text-[#0F172A] text-[18px] font-extrabold">免费体验课</h2>
                    <span className="bg-gradient-to-r from-[#FF7A45] to-[#FF5722] text-white text-[10px] font-bold px-3 py-1.5 rounded-full shadow-sm imp-pulse-soft">🎁 限时免费</span>
                  </div>
                  <div className="flex gap-4 flex-1 min-h-0 relative z-10">
                    {trialCourses.map((course) => {
                      const isLocked = course.status === "locked"
                      return (
                        <div key={course.id} className={`flex-1 rounded-[20px] overflow-hidden bg-white flex flex-col ${isLocked ? "opacity-50 grayscale-[25%]" : ""}`} style={{ transition: "transform 400ms cubic-bezier(0.16,1,0.3,1), box-shadow 400ms cubic-bezier(0.16,1,0.3,1)", boxShadow: "0 4px 16px -4px rgba(0,0,0,0.08)", border: "2px solid rgba(255,255,255,0.7)", borderRadius: course.id === 1 ? "20px 20px 28px 12px" : "12px 20px 20px 28px" }} onMouseEnter={e => { if (!isLocked) { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 16px 40px -8px rgba(0,0,0,0.15)"; } }} onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 4px 16px -4px rgba(0,0,0,0.08)"; }}>
                          <div className="aspect-[4/3] relative overflow-hidden" style={{ backgroundColor: course.id === 1 ? "#FFF0EB" : "#EEF2FF" }}>
                            <div className="absolute inset-0 flex items-center justify-center">
                              <svg viewBox="0 0 80 80" className="w-14 h-14"><circle cx="40" cy="40" r="30" fill="white" /><circle cx="30" cy="36" r="3.5" fill="#333" /><circle cx="50" cy="36" r="3.5" fill="#333" /><circle cx="29" cy="34.5" r="1.2" fill="white" /><circle cx="49" cy="34.5" r="1.2" fill="white" /><path d="M32 50 Q40 58 48 50" stroke="#FF7A45" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>
                            </div>
                            <div className="absolute top-2.5 left-2.5">
                              {isLocked ? (
                                <div className="flex items-center gap-1 bg-[#E2E8F0] text-[#64748B] px-2 py-1 rounded-full text-[9px] font-bold shadow-sm">🔒 未解锁</div>
                              ) : (
                                <div className="flex items-center gap-1 bg-[#EEF2FF] text-[#4F46E5] px-2 py-1 rounded-full text-[9px] font-bold shadow-sm border border-[#C7D2FE]">✨ 待学习</div>
                              )}
                            </div>
                          </div>
                          <div className="px-3.5 pt-2.5 pb-3 flex flex-col flex-1">
                            <span className="text-[#94A3B8] font-bold text-[9px] tracking-wide mb-0.5">{course.level}</span>
                            <h3 className="text-[#0F172A] font-extrabold text-[15px] leading-snug mb-0.5">{course.title}</h3>
                            <p className="text-[#94A3B8] font-medium text-[11px] mb-auto">{course.desc}</p>
                            <button type="button" className={`w-full py-2 rounded-full font-bold text-[11px] mt-2 ${isLocked ? "bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed" : "bg-[#EEF2FF] text-[#4F46E5] hover:bg-[#C7D2FE]"}`} disabled={isLocked} style={{ transition: "all 150ms cubic-bezier(0.16,1,0.3,1)" }}>{isLocked ? "敬请期待" : "开始学习 →"}</button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
                <div className="flex-1 bg-white/95 backdrop-blur-xl rounded-[28px] p-6 flex flex-col relative overflow-hidden border-2 border-white/50 imp-fade-up imp-stagger-2" style={{ boxShadow: "0 8px 32px -8px rgba(0,0,0,0.12)", borderRadius: "28px 28px 16px 36px" }}>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/50 via-transparent to-transparent pointer-events-none" />
                  <div className="relative z-10 flex flex-col h-full">
                    <h3 className="text-[#0F172A] text-[18px] font-extrabold mb-2 flex items-center gap-2.5">
                      <div className="bg-gradient-to-br from-[#FF956B] to-[#FF5722] p-2 rounded-xl text-white shadow-[0_4px_12px_-4px_rgba(255,87,34,0.4)]">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" /></svg>
                      </div>
                      Luna口语课程
                    </h3>
                    <p className="text-[#64748B] font-medium text-[12px] mb-3 leading-relaxed">AI外教一对一，专为3-12岁儿童设计的英语口语课程。</p>
                    <div className="flex flex-col gap-2 mb-4 flex-1 justify-center">
                      {["AI智能外教，随时随地学习", "游戏化教学，激发学习兴趣", "科学分级，因材施教"].map((text) => (
                        <div key={text} className="flex items-center gap-2.5 text-[12px] font-semibold text-[#1E293B] bg-[#F8FAFC] p-2.5 rounded-xl border border-[#E2E8F0]">
                          <div className="bg-[#DCFCE7] p-1 rounded-lg text-[#16A34A]"><svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" /></svg></div>
                          {text}
                        </div>
                      ))}
                    </div>
                    <div className="mt-auto flex flex-col gap-2">
                      <button type="button" className="w-full py-2.5 bg-gradient-to-r from-[#FF7A45] to-[#FF5722] text-white rounded-full font-bold text-[13px] shadow-[0_6px_20px_-4px_rgba(255,87,34,0.45)] active:scale-[0.98] outline-none" style={{ transition: "all 200ms cubic-bezier(0.16,1,0.3,1)" }} onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-1px)"; }} onMouseLeave={e => { e.currentTarget.style.transform = ""; }}>兑换课程 →</button>
                      <button type="button" className="w-full py-2.5 bg-[#F1F5F9] text-[#475569] border border-[#E2E8F0] rounded-full font-bold text-[13px] active:scale-[0.98] outline-none hover:bg-[#E2E8F0]" style={{ transition: "all 150ms cubic-bezier(0.16,1,0.3,1)" }}>了解更多</button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-5 shrink-0 imp-fade-up" style={{ animationDelay: "300ms", height: "clamp(110px, 14vh, 140px)" }}>
                <div className="flex-[1.6] bg-white/95 backdrop-blur-xl rounded-[24px] px-7 py-5 flex items-center relative overflow-hidden group border-2 border-white/50 cursor-pointer" style={{ transition: "all 400ms cubic-bezier(0.16,1,0.3,1)", boxShadow: "0 6px 24px -6px rgba(0,0,0,0.1)", borderRadius: "24px 24px 32px 16px" }} onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 16px 40px -8px rgba(0,0,0,0.15)"; }} onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 6px 24px -6px rgba(0,0,0,0.1)"; }}>
                  <div className="absolute inset-0 bg-gradient-to-br from-[#EEF2FF]/80 via-white/40 to-transparent pointer-events-none" />
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 text-[44px] opacity-50 group-hover:scale-110" style={{ transition: "transform 500ms cubic-bezier(0.16,1,0.3,1)" }}>🎊</div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <span className="bg-[#EEF2FF] text-[#4F46E5] text-[10px] font-bold px-2.5 py-[3px] rounded-full border border-[#C7D2FE]">🆕 新人</span>
                      <h3 className="text-[#0F172A] text-[15px] font-extrabold">新用户专享优惠</h3>
                    </div>
                    <p className="text-[#64748B] font-medium text-[12px] mb-3">首次购课享 8.8 折，更有惊喜伴学礼包</p>
                    <button type="button" className="bg-[#6B7BFF] text-white px-5 py-2 rounded-full text-[12px] font-bold w-fit shadow-[0_4px_16px_-4px_rgba(107,123,255,0.4)]">立即抢购 →</button>
                  </div>
                </div>
                <div className="flex-1 bg-white/95 backdrop-blur-xl rounded-[24px] px-7 py-5 flex flex-col justify-center border-2 border-white/50 cursor-pointer group relative overflow-hidden" style={{ transition: "all 400ms cubic-bezier(0.16,1,0.3,1)", boxShadow: "0 6px 24px -6px rgba(0,0,0,0.1)", borderRadius: "24px 24px 16px 32px" }} onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 16px 40px -8px rgba(0,0,0,0.15)"; }} onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 6px 24px -6px rgba(0,0,0,0.1)"; }}>
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FFF5F0]/80 via-white/40 to-transparent pointer-events-none" />
                  <div className="absolute right-5 bottom-3 text-[32px] opacity-50 group-hover:scale-110 group-hover:-rotate-6" style={{ transition: "all 500ms cubic-bezier(0.16,1,0.3,1)" }}>🎈</div>
                  <h3 className="text-[#0F172A] text-[15px] font-extrabold mb-1 relative z-10">分享有礼</h3>
                  <p className="text-[#64748B] font-medium text-[12px] mb-3 relative z-10">分享给好友，双方得优惠</p>
                  <button type="button" className="bg-gradient-to-r from-[#FF7A45] to-[#FF5722] text-white px-5 py-2 rounded-full text-[12px] font-bold w-fit relative z-10 shadow-[0_4px_16px_-4px_rgba(255,87,34,0.4)]">立即分享 →</button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Bottom branding */}
        <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-2 opacity-70 z-20">
          <div className="w-[20px] h-[20px] rounded-full overflow-hidden">
            <svg viewBox="0 0 32 32" className="w-full h-full"><circle cx="16" cy="16" r="16" fill="#FFE0BD" /><ellipse cx="16" cy="10" rx="10" ry="8" fill="#C45C26" /><circle cx="11" cy="16" r="2" fill="#333" /><circle cx="21" cy="16" r="2" fill="#333" /><path d="M12 21 Q16 24 20 21" stroke="#E57373" strokeWidth="1.5" fill="none" strokeLinecap="round" /></svg>
          </div>
          <span className="text-white/60 font-bold tracking-wide text-[10px]">Luna口语</span>
        </div>
      </div>
      {/* ===== 新手引导遮罩 ===== */}
      {guideStep > 0 && spotlightRect && (
        <div className="absolute inset-0 z-[55]" style={{ pointerEvents: "auto" }}>
          {/* 遮罩层 — 使用 clip-path 镂空高亮区域 */}
          <div
            className="absolute inset-0"
            style={{
              background: "rgba(0,0,0,0.55)",
              clipPath: `polygon(
                0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%,
                ${spotlightRect.x}px ${spotlightRect.y}px,
                ${spotlightRect.x}px ${spotlightRect.y + spotlightRect.h}px,
                ${spotlightRect.x + spotlightRect.w}px ${spotlightRect.y + spotlightRect.h}px,
                ${spotlightRect.x + spotlightRect.w}px ${spotlightRect.y}px,
                ${spotlightRect.x}px ${spotlightRect.y}px
              )`,
            }}
          />

          {/* 高亮边框光晕 */}
          <div
            className="absolute rounded-[26px] pointer-events-none"
            style={{
              left: spotlightRect.x - 2,
              top: spotlightRect.y - 2,
              width: spotlightRect.w + 4,
              height: spotlightRect.h + 4,
              boxShadow: "0 0 0 3px rgba(124,58,237,0.6), 0 0 24px 4px rgba(124,58,237,0.25)",
              animation: "pulse-guide 2s ease-in-out infinite",
            }}
          />

          {/* 引导卡片 */}
          <div
            className="absolute flex items-start gap-5"
            style={{
              left: spotlightRect.x + spotlightRect.w + 20,
              top: spotlightRect.y + 8,
              maxWidth: 320,
              animation: "fadeSlideIn 400ms cubic-bezier(0.16,1,0.3,1) both",
            }}
          >
            {/* 连接线 */}
            <div className="flex-shrink-0 mt-6">
              <svg width="28" height="2" viewBox="0 0 28 2"><line x1="0" y1="1" x2="28" y2="1" stroke="#A78BFA" strokeWidth="2" strokeDasharray="4 3" /></svg>
            </div>

            <div className="bg-white/95 backdrop-blur-2xl rounded-[22px] shadow-[0_20px_48px_-12px_rgba(0,0,0,0.25)] border border-white/70 p-5 flex flex-col gap-3.5 w-[280px]">
              {/* 步骤指示 */}
              <div className="flex items-center gap-2 mb-0.5">
                <span className="bg-[#7C3AED] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">{guideStep}/2</span>
                <span className="text-[11px] text-[#94A3B8] font-medium">新手引导</span>
              </div>

              {/* 插图 + 文案 */}
              <div className="flex gap-3.5 items-start">
                <div className="w-[56px] h-[56px] rounded-[14px] flex items-center justify-center flex-shrink-0" style={{ background: guideStep === 1 ? "#FFF7ED" : "#EFF6FF" }}>
                  {guideStep === 1 ? (
                    <svg viewBox="0 0 48 48" className="w-[36px] h-[36px]">
                      <rect x="8" y="6" width="32" height="36" rx="6" fill="#FFB347" />
                      <rect x="14" y="14" width="20" height="3" rx="1.5" fill="white" opacity="0.85" />
                      <rect x="14" y="21" width="14" height="3" rx="1.5" fill="white" opacity="0.6" />
                      <circle cx="36" cy="36" r="8" fill="#FF7A45" />
                      <path d="M33 36 L35 38 L39 34" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 48 48" className="w-[36px] h-[36px]">
                      <circle cx="24" cy="18" r="10" fill="#60A5FA" />
                      <circle cx="24" cy="18" r="6" fill="#BFDBFE" />
                      <circle cx="21" cy="16" r="1.5" fill="#1E3A5F" />
                      <circle cx="27" cy="16" r="1.5" fill="#1E3A5F" />
                      <path d="M22 21 Q24 23 26 21" stroke="#1E3A5F" strokeWidth="1.2" fill="none" strokeLinecap="round" />
                      <ellipse cx="24" cy="38" rx="14" ry="8" fill="#60A5FA" />
                      <circle cx="38" cy="14" r="6" fill="#34D399" />
                      <path d="M36 14 L37.5 15.5 L40 13" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    </svg>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-[15px] font-extrabold text-[#1A1A2E] mb-1 leading-snug">
                    {guideStep === 1 ? "完成学前准备" : "添加学习顾问"}
                  </h4>
                  <p className="text-[12px] text-[#64748B] font-medium leading-relaxed">
                    {guideStep === 1
                      ? "学习前请先完成设备检测和环境设置，确保上课体验顺畅~"
                      : "添加专属学习顾问，遇到问题随时咨询，陪伴孩子整个学习过程"}
                  </p>
                </div>
              </div>

              {/* 按钮 */}
              <div className="flex gap-2.5 mt-0.5">
                <button
                  type="button"
                  onClick={() => {
                    if (guideStep === 1) { setGuideStep(2) }
                    else { setGuideStep(0); onGuideDone?.() }
                  }}
                  className="flex-1 h-[38px] rounded-[12px] bg-[#F1F5F9] text-[#64748B] text-[13px] font-bold hover:bg-[#E2E8F0] active:scale-[0.97] transition-all"
                >
                  跳过
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setGuideStep(0)
                    onGuideDone?.()
                    if (guideStep === 1) onGuidePreStudy?.()
                    else onGuideAddAdvisor?.()
                  }}
                  className="flex-1 h-[38px] rounded-[12px] bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white text-[13px] font-bold shadow-[0_4px_16px_-4px_rgba(124,58,237,0.4)] hover:-translate-y-0.5 active:scale-[0.97] transition-all"
                >
                  立即操作 →
                </button>
              </div>
            </div>
          </div>

          <style>{`
            @keyframes pulse-guide {
              0%, 100% { box-shadow: 0 0 0 3px rgba(124,58,237,0.6), 0 0 24px 4px rgba(124,58,237,0.25); }
              50% { box-shadow: 0 0 0 5px rgba(124,58,237,0.4), 0 0 32px 8px rgba(124,58,237,0.15); }
            }
            @keyframes fadeSlideIn {
              from { opacity: 0; transform: translateX(-12px); }
              to { opacity: 1; transform: translateX(0); }
            }
          `}</style>
        </div>
      )}

      {/* ===== 欢迎弹窗：输入英文名 + 选择头像 ===== */}
      {welcomeVisible && (
        <div className="absolute inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />
          <div className="relative w-[88%] max-w-[440px] bg-white rounded-[28px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-[#7C3AED] via-[#EC4899] to-[#F59E0B]" />
            <div className="px-7 pt-8 pb-7 flex flex-col items-center">
              <h2 className="text-[22px] font-black text-[#1A1A2E] mb-1">欢迎来到 Luna口语 🎉</h2>
              <p className="text-[13px] text-[#8B8BA0] font-medium mb-6">给自己取一个英文名，选一个喜欢的头像吧</p>

              {/* 头像选择 */}
              <div className="grid grid-cols-4 gap-3 mb-6 w-full">
                {avatarOptions.map(a => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => setSelectedAvatar(a.id)}
                    className={`aspect-square rounded-[16px] flex items-center justify-center text-[28px] transition-all duration-300 border-[3px] ${
                      selectedAvatar === a.id
                        ? "border-[#7C3AED] scale-105 shadow-[0_4px_16px_-4px_rgba(124,58,237,0.3)]"
                        : "border-transparent hover:scale-105"
                    }`}
                    style={{ backgroundColor: a.bg }}
                  >
                    {a.label}
                  </button>
                ))}
              </div>

              {/* 英文名输入 */}
              <input
                type="text"
                value={welcomeName}
                onChange={(e) => setWelcomeName(e.target.value)}
                placeholder="请输入你的英文名，如 Lucky"
                className="w-full h-[48px] rounded-[14px] border-2 border-[#E2E8F0] px-4 text-[15px] font-medium text-[#1A1A2E] placeholder-[#CBD5E1] focus:border-[#7C3AED] focus:outline-none transition-colors mb-6 text-center"
                autoFocus
              />

              <button
                type="button"
                disabled={!welcomeName.trim()}
                onClick={() => { setWelcomeVisible(false); onWelcomeDone?.(); if (showGuide) setTimeout(() => setGuideStep(1), 600) }}
                className="w-full h-[50px] rounded-[16px] bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white text-[16px] font-bold shadow-[0_8px_24px_-6px_rgba(124,58,237,0.4)] active:scale-[0.98] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                开始探索 →
              </button>
            </div>
          </div>
        </div>
      )}
    </TabletLayout>
  )
}
