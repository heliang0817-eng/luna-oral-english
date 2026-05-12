"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { TabletLayout } from "@/components/tablet-layout"
import { WhimsicalBackground } from "@/components/whimsical-background"

interface HomePageProps {
  onViewProfile?: () => void
  onViewLevel?: () => void
  onAddAdvisor?: () => void
  onPreStudy?: () => void
  onUpgradeAnnual?: () => void
  onCourseClick?: (info: { title: string; subtitle: string; level: string; cover: string; canStart: boolean }) => void
  scrollToUnit?: number | null
  showWelcome?: boolean
  onWelcomeDone?: () => void
  showGuide?: boolean
  onGuideDone?: () => void
  onGuidePreStudy?: () => void
  onGuideAddAdvisor?: () => void
  debugGuideMode?: boolean
  hasPurchased?: boolean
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

interface CardGroup {
  label: string
  cards: WeekCard[]
}

type HomeState = "no-course" | "trial" | "trial-showcase" | "unleveled" | "week1" | "week2" | "week3" | "inactive-unlock"

const HOME_STATE_OPTIONS: { key: HomeState; label: string }[] = [
  { key: "no-course", label: "未购买课程" },
  { key: "trial", label: "未购基础" },
  { key: "trial-showcase", label: "体验课模式" },
  { key: "unleveled", label: "未定级" },
  { key: "week1", label: "购买当周" },
  { key: "week2", label: "购买第二周" },
  { key: "week3", label: "购买第三周" },
  { key: "inactive-unlock", label: "未学习·持续解锁" },
]

function getCardGroupsByState(state: HomeState): CardGroup[] {
  const prepLabel = state === "unleveled" ? "学前准备" : "L2 · 学前准备"
  const prepGroup: CardGroup = {
    label: prepLabel,
    cards: [
      { id: 0, type: "prep", title: "家长准备课", subtitle: "完成设备检测和学习环境设置" },
    ],
  }

  switch (state) {
    case "no-course":
      return [prepGroup]

    case "trial":
      return [prepGroup]

    case "trial-showcase":
      return [
        prepGroup,
        {
          label: "体验专区 · Trial Lesson",
          cards: [
            { id: 14, type: "course", title: "My Dream Pet", subtitle: "体验课", level: "L2", status: "unlocked" },
          ],
        },
        {
          label: "Unit 1 · Hello World",
          cards: [
            { id: 10, type: "course", title: "A Fun Day", subtitle: "Lesson 1", level: "L2", status: "locked" },
            { id: 11, type: "course", title: "Let's Go to the Beach!", subtitle: "Lesson 2", level: "L2", status: "locked" },
            { id: 12, type: "course", title: "I Like Fishing!", subtitle: "Lesson 3", level: "L2", status: "locked" },
            { id: 13, type: "course", title: "Colors Around Us", subtitle: "Lesson 4", level: "L2", status: "locked" },
          ],
        },
      ]

    case "unleveled":
      return [
        prepGroup,
        {
          label: "体验专区",
          cards: [
            { id: 14, type: "course", title: "通用体验课", subtitle: "体验课", status: "unlocked" },
          ],
        },
        {
          label: "正式课程",
          cards: [
            { id: 10, type: "course", title: "A Fun Day", subtitle: "Lesson 1", status: "locked" },
            { id: 11, type: "course", title: "Let's Go to the Beach!", subtitle: "Lesson 2", status: "locked" },
            { id: 12, type: "course", title: "I Like Fishing!", subtitle: "Lesson 3", status: "locked" },
            { id: 13, type: "course", title: "Colors Around Us", subtitle: "Lesson 4", status: "locked" },
          ],
        },
      ]

    case "week1":
      return [
        prepGroup,
        {
          label: "Unit 1 · Hello World",
          cards: [
            { id: 10, type: "course", title: "A Fun Day", subtitle: "Lesson 1", level: "L2", status: "locked" },
            { id: 11, type: "course", title: "Let's Go to the Beach!", subtitle: "Lesson 2", level: "L2", status: "locked" },
          ],
        },
      ]

    case "week2":
      return [
        prepGroup,
        {
          label: "Unit 1 · Hello World",
          cards: [
            { id: 10, type: "course", title: "A Fun Day", subtitle: "Lesson 1", level: "L2", status: "learning" },
            { id: 11, type: "course", title: "Let's Go to the Beach!", subtitle: "Lesson 2", level: "L2", status: "unlocked" },
            { id: 12, type: "course", title: "I Like Fishing!", subtitle: "Lesson 3", level: "L2", status: "locked" },
            { id: 13, type: "course", title: "Colors Around Us", subtitle: "Lesson 4", level: "L2", status: "locked" },
          ],
        },
      ]

    case "week3":
      return [
        prepGroup,
        {
          label: "Unit 1 · Hello World",
          cards: [
            { id: 10, type: "course", title: "A Fun Day", subtitle: "Lesson 1", level: "L2", status: "completed" },
            { id: 11, type: "course", title: "Let's Go to the Beach!", subtitle: "Lesson 2", level: "L2", status: "completed" },
            { id: 12, type: "course", title: "I Like Fishing!", subtitle: "Lesson 3", level: "L2", status: "learning" },
            { id: 13, type: "course", title: "Colors Around Us", subtitle: "Lesson 4", level: "L2", status: "unlocked" },
          ],
        },
        {
          label: "Unit 2 · My Family",
          cards: [
            { id: 20, type: "course", title: "Meet My Family", subtitle: "Lesson 1", level: "L2", status: "locked" },
            { id: 21, type: "course", title: "My Best Friend", subtitle: "Lesson 2", level: "L2", status: "locked" },
          ],
        },
      ]

    case "inactive-unlock":
      return [
        prepGroup,
        {
          label: "Unit 1 · Hello World",
          cards: [
            { id: 10, type: "course", title: "A Fun Day", subtitle: "Lesson 1", level: "L2", status: "completed" },
            { id: 11, type: "course", title: "Let's Go to the Beach!", subtitle: "Lesson 2", level: "L2", status: "completed" },
            { id: 12, type: "course", title: "I Like Fishing!", subtitle: "Lesson 3", level: "L2", status: "learning" },
            { id: 13, type: "course", title: "Colors Around Us", subtitle: "Lesson 4", level: "L2", status: "unlocked" },
          ],
        },
        {
          label: "Unit 2 · My Family",
          cards: [
            { id: 20, type: "course", title: "Meet My Family", subtitle: "Lesson 1", level: "L2", status: "unlocked" },
            { id: 21, type: "course", title: "My Best Friend", subtitle: "Lesson 2", level: "L2", status: "unlocked" },
            { id: 22, type: "course", title: "A Happy Home", subtitle: "Lesson 3", level: "L2", status: "unlocked" },
            { id: 23, type: "course", title: "Family Fun Time", subtitle: "Lesson 4", level: "L2", status: "unlocked" },
          ],
        },
        {
          label: "Unit 3 · Animals",
          cards: [
            { id: 30, type: "course", title: "At the Zoo", subtitle: "Lesson 1", level: "L2", status: "unlocked" },
            { id: 31, type: "course", title: "My Pet Cat", subtitle: "Lesson 2", level: "L2", status: "unlocked" },
            { id: 32, type: "course", title: "Farm Animals", subtitle: "Lesson 3", level: "L2", status: "unlocked" },
            { id: 33, type: "course", title: "Ocean Friends", subtitle: "Lesson 4", level: "L2", status: "unlocked" },
          ],
        },
        {
          label: "Unit 4 · Food & Drinks",
          cards: [
            { id: 40, type: "course", title: "Yummy Fruits", subtitle: "Lesson 1", level: "L2", status: "unlocked" },
            { id: 41, type: "course", title: "Let's Have Lunch", subtitle: "Lesson 2", level: "L2", status: "unlocked" },
            { id: 42, type: "course", title: "Ice Cream Time", subtitle: "Lesson 3", level: "L2", status: "locked" },
            { id: 43, type: "course", title: "Cooking Together", subtitle: "Lesson 4", level: "L2", status: "locked" },
          ],
        },
      ]
  }
}

const courseImages: Record<number, string> = {
  14: "/course-cover-2.png",
  10: "/course-cover-2.png",
  11: "/course-cover-1.png",
  12: "/course-cover-1.png",
  13: "/course-cover-2.png",
  20: "/course-cover-1.png",
  21: "/course-cover-2.png",
  22: "/course-cover-1.png",
  23: "/course-cover-2.png",
  30: "/course-cover-2.png",
  31: "/course-cover-1.png",
  32: "/course-cover-2.png",
  33: "/course-cover-1.png",
  40: "/course-cover-1.png",
  41: "/course-cover-2.png",
  42: "/course-cover-1.png",
  43: "/course-cover-2.png",
}

const courseBriefs: Record<number, string> = {
  14: "通过有趣互动认识课堂流程，建立开口表达信心。",
  10: "学习日常活动词汇，用 I like... 说出你的喜好。",
  11: "走进海边场景，练习描述天气、活动和感受。",
  12: "围绕 fishing 主题，提升词汇发音和连贯表达。",
  13: "在颜色任务中完成问答互动，训练完整句输出。",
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
  onViewProfile,
  onViewLevel,
  onAddAdvisor,
  onPreStudy,
  onUpgradeAnnual,
  onCourseClick,
  scrollToUnit,
  showWelcome = false,
  onWelcomeDone,
  showGuide = false,
  onGuideDone,
  onGuidePreStudy,
  onGuideAddAdvisor,
  debugGuideMode = false,
  hasPurchased = true,
}: HomePageProps) {
  const [homeState, setHomeState] = useState<HomeState>(hasPurchased ? "week1" : "trial-showcase")
  const [showLockedCourseModal, setShowLockedCourseModal] = useState(false)
  const cardGroups = getCardGroupsByState(homeState)

  const allCourseCards = cardGroups.flatMap(g => g.cards.filter(c => c.type === "course"))
  const canStartCourse = useCallback((card: WeekCard) => {
    if (card.status === "locked") return false
    if (card.status === "learning" || card.status === "completed") return true
    const idx = allCourseCards.findIndex(c => c.id === card.id)
    if (idx <= 0) return true
    const prev = allCourseCards[idx - 1]
    return prev.status === "completed"
  }, [allCourseCards])

  const handleCourseClick = useCallback((card: WeekCard) => {
    if (card.status === "locked") return
    onCourseClick?.({
      title: card.title,
      subtitle: card.subtitle || "",
      level: card.level || "L2",
      cover: courseImages[card.id] || "/course-cover-1.png",
      canStart: canStartCourse(card),
    })
  }, [canStartCourse, onCourseClick])

  const [switcherPos, setSwitcherPos] = useState({ x: 0, y: 0 })
  const [switcherCentered, setSwitcherCentered] = useState(true)
  const [isSwitcherDragging, setIsSwitcherDragging] = useState(false)
  const switcherDragOffset = useRef({ x: 0, y: 0 })
  const switcherRef = useRef<HTMLDivElement>(null)

  const onSwitcherMouseDown = useCallback((e: React.MouseEvent) => {
    const el = switcherRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (switcherCentered) {
      setSwitcherPos({ x: rect.left, y: rect.top })
      setSwitcherCentered(false)
    }
    setIsSwitcherDragging(true)
    switcherDragOffset.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    }
  }, [switcherCentered])

  const onSwitcherMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isSwitcherDragging) return
    setSwitcherPos({
      x: e.clientX - switcherDragOffset.current.x,
      y: e.clientY - switcherDragOffset.current.y,
    })
  }, [isSwitcherDragging])

  const onSwitcherMouseUp = useCallback(() => {
    setIsSwitcherDragging(false)
  }, [])

  const [welcomeVisible, setWelcomeVisible] = useState(showWelcome)
  const [welcomeName, setWelcomeName] = useState("")
  const [selectedAvatar, setSelectedAvatar] = useState("bear")
  const scrollRef = useRef<HTMLDivElement>(null)
  const prepCardRef = useRef<HTMLDivElement>(null)
  const trialCardRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [guideStep, setGuideStep] = useState<0 | 1 | 2>(showGuide && !showWelcome ? 1 : 0)
  const [spotlightRect, setSpotlightRect] = useState<{ x: number; y: number; w: number; h: number } | null>(null)

  useEffect(() => {
    if (!debugGuideMode) return
    // 调试模式下直接拉起引导并切到含体验课的状态，便于反复验证两步引导
    setWelcomeVisible(false)
    setHomeState("trial-showcase")
    setGuideStep(1)
  }, [debugGuideMode])

  useEffect(() => {
    if (guideStep === 0) { setSpotlightRect(null); return }
    let cancelled = false
    const measure = () => {
      if (cancelled) return
      const target = guideStep === 1 ? prepCardRef.current : trialCardRef.current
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

  useEffect(() => {
    if (!scrollToUnit || !scrollRef.current) return
    const target = scrollRef.current.querySelector(`[data-unit="${scrollToUnit}"]`) as HTMLElement
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" })
      }, 300)
    }
  }, [scrollToUnit])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    if (homeState === "no-course" || homeState === "trial" || homeState === "trial-showcase" || homeState === "unleveled" || homeState === "week1") {
      el.scrollLeft = 0
      return
    }
    const scrollTo = (target: HTMLElement) => {
      requestAnimationFrame(() => {
        const elRect = el.getBoundingClientRect()
        const targetRect = target.getBoundingClientRect()
        el.scrollLeft += targetRect.left - elRect.left
      })
    }
    if (homeState === "week3" || homeState === "inactive-unlock") {
      const cardEl = el.querySelector('[data-card-id="12"]') as HTMLElement
      if (cardEl) scrollTo(cardEl)
      return
    }
    const unitEl = el.querySelector('[data-unit="1"]') as HTMLElement
    if (unitEl) scrollTo(unitEl)
  }, [homeState])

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
  }, [])

  return (
    <TabletLayout noBg>
      <div
        ref={containerRef}
        className="h-full w-full relative overflow-hidden bg-main-gradient"
        style={{ fontFamily: "'Nunito', 'SF Pro Rounded', system-ui, sans-serif" }}
        onMouseMove={onSwitcherMouseMove}
        onMouseUp={onSwitcherMouseUp}
        onMouseLeave={onSwitcherMouseUp}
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
                <span className="text-white font-extrabold text-[15px] leading-none drop-shadow-sm">小明</span>
                <div className="flex items-center gap-1 bg-white/15 rounded-full px-2 py-0.5 border border-white/15">
                  <svg className="w-[12px] h-[12px]" viewBox="0 0 24 24" fill="#FFD89B"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" /></svg>
                  <span className="text-white/80 font-bold text-[10px]">999</span>
                </div>
              </div>
            </div>
          </div>

          {/* 中间：级别标识（未定级模式隐藏） */}
          {homeState !== "unleveled" && (
            <div className="absolute left-1/2 -translate-x-1/2 flex items-center imp-fade-up imp-stagger-1">
              <button type="button" onClick={() => onViewLevel?.()} className="flex items-center gap-2.5 bg-white/20 backdrop-blur-sm rounded-full pl-2 pr-5 py-1.5 border border-white/25 hover:bg-white/30 active:scale-[0.96] transition-all duration-200 outline-none group">
                <div className="w-[40px] h-[40px] rounded-full bg-gradient-to-br from-[#FFE066] via-[#FFB347] to-[#FF7A45] flex items-center justify-center shadow-[0_3px_12px_-2px_rgba(255,140,66,0.5)] group-hover:scale-110 transition-transform">
                  <svg viewBox="0 0 40 40" className="w-[28px] h-[28px]">
                    <circle cx="20" cy="20" r="14" fill="white" opacity="0.3" />
                    <text x="20" y="21" textAnchor="middle" dominantBaseline="central" fill="white" fontSize="14" fontWeight="900" fontFamily="Nunito, system-ui, sans-serif">2</text>
                    <circle cx="30" cy="10" r="4" fill="#FF6B9D" />
                    <path d="M28.5 10 L30 7.5 L31.5 10" fill="#FFE066" />
                    <circle cx="10" cy="12" r="3" fill="#A78BFA" opacity="0.8" />
                    <circle cx="32" cy="28" r="2.5" fill="#34D399" opacity="0.7" />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="text-white/50 text-[9px] font-bold tracking-widest uppercase leading-none">Level</span>
                  <span className="text-white font-black text-[17px] leading-tight drop-shadow-sm" style={{ fontFamily: "'Nunito', system-ui, sans-serif" }}>L2</span>
                </div>
                <svg viewBox="0 0 16 16" className="w-[12px] h-[12px] text-white/40 ml-0.5"><path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>
              </button>
            </div>
          )}

          <div className="flex items-center gap-3.5 imp-fade-up imp-stagger-2">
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
        <div className="absolute top-[112px] left-0 right-0 bottom-[48px] flex flex-col z-10 px-16 justify-center min-w-0 overflow-hidden">


          {/* 卡片滚动区域 */}
          <div ref={scrollRef} className="shrink-0 min-w-0 overflow-x-auto overflow-y-hidden hide-scrollbar select-none" style={{ WebkitOverflowScrolling: "touch" }}>
            <div className="flex items-start gap-20 pb-4">
              {cardGroups.map((group, gi) => {
                const unitMatch = group.label.match(/Unit\s+(\d+)/)
                const unitNum = unitMatch ? parseInt(unitMatch[1]) : 0
                return (
                <div key={group.label} data-unit={unitNum} className="shrink-0 flex flex-col imp-fade-up" style={{ animationDelay: `${gi * 80}ms` }}>
                  <div className="mb-8 pl-1" style={{ fontFamily: "'Nunito', 'Quicksand', 'Comic Neue', system-ui, sans-serif" }}>
                    {group.label.includes("·") ? (
                      <>
                        <p className="text-white/60 text-[12px] font-bold tracking-widest uppercase drop-shadow-sm">{group.label.split("·")[0].trim()}</p>
                        <h2 className="text-white text-[22px] font-black tracking-tight drop-shadow-sm leading-tight mt-0.5">{group.label.split("·")[1].trim()}</h2>
                      </>
                    ) : (
                      <h2 className="text-white text-[22px] font-black tracking-tight drop-shadow-sm leading-tight">{group.label}</h2>
                    )}
                  </div>
                  <div className="flex items-center gap-5" style={{ height: 500 }}>
                    {group.cards.map((card, ci) => {
                      const isLearning = card.type === "course" && card.status === "learning"
                      const isLocked = card.type === "course" && card.status === "locked"
                      const isTrialCourse = card.type === "course" && card.subtitle === "体验课"
                      const isShowcaseTrial = isTrialCourse && (homeState === "trial-showcase" || homeState === "unleveled")
                      const prevCard = ci > 0 ? group.cards[ci - 1] : null
                      const prevCompleted = !prevCard || prevCard.type !== "course" || prevCard.status === "completed"
                      const canStudy = card.type === "course" && !isLocked && !isLearning && card.status === "unlocked" ? prevCompleted : true
                      const shadow = isShowcaseTrial
                        ? "0 0 0 2.5px rgba(251,146,60,0.52), 0 16px 40px -10px rgba(249,115,22,0.35), 0 4px 14px -2px rgba(0,0,0,0.08)"
                        : isTrialCourse
                        ? "0 0 0 2.5px rgba(245,158,11,0.55), 0 12px 34px -6px rgba(245,158,11,0.3), 0 4px 14px -2px rgba(0,0,0,0.08)"
                        : isLearning
                        ? "0 0 0 2.5px rgba(107,75,255,0.5), 0 8px 28px -4px rgba(107,75,255,0.25), 0 4px 12px -2px rgba(0,0,0,0.08)"
                        : "0 6px 22px -4px rgba(0,0,0,0.1)"
                      const hoverShadow = isShowcaseTrial
                        ? "0 0 0 2.5px rgba(251,146,60,0.62), 0 24px 50px -14px rgba(249,115,22,0.42), 0 8px 20px -4px rgba(0,0,0,0.1)"
                        : isTrialCourse
                        ? "0 0 0 2.5px rgba(245,158,11,0.65), 0 18px 44px -8px rgba(245,158,11,0.35), 0 8px 20px -4px rgba(0,0,0,0.1)"
                        : isLearning
                        ? "0 0 0 2.5px rgba(107,75,255,0.6), 0 16px 40px -6px rgba(107,75,255,0.3), 0 8px 20px -4px rgba(0,0,0,0.1)"
                        : "0 14px 36px -6px rgba(0,0,0,0.18)"
                      const cardW = isShowcaseTrial ? "w-[320px]" : isTrialCourse ? "w-[340px]" : isLearning ? "w-[320px]" : "w-[290px]"
                      const cardCls = `${cardW} shrink-0 rounded-[48px] overflow-hidden group flex flex-col snap-start ${isLocked ? "opacity-60 grayscale-[30%] cursor-pointer" : "cursor-pointer"}`
                      const cardSty: React.CSSProperties = {
                        transition: "transform 400ms cubic-bezier(0.16,1,0.3,1), box-shadow 400ms cubic-bezier(0.16,1,0.3,1)",
                        boxShadow: shadow,
                        border: "2.5px solid rgba(255,255,255,0.7)",
                        outline: isLearning || isTrialCourse ? "3.5px solid white" : "none",
                        outlineOffset: isLearning || isTrialCourse ? "6px" : "0",
                      }
                      const onE = (e: React.MouseEvent<HTMLDivElement>) => { if (!isLocked) { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = hoverShadow } }
                      const onL = (e: React.MouseEvent<HTMLDivElement>) => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = shadow }

                      if (card.type === "prep") {
                        return (
                          <div ref={prepCardRef} key={card.id} data-card-id={card.id} className={`${cardCls} bg-[#FFF8F0]`} style={{ ...cardSty, minHeight: 460, position: "relative", zIndex: guideStep === 1 ? 60 : undefined }} onMouseEnter={onE} onMouseLeave={onL}>
                            <div className="px-5 pt-5 pb-2" style={{ fontFamily: "'Nunito', 'Quicksand', 'Comic Neue', system-ui, sans-serif" }}>
                              <p className="text-[#94A3B8] text-[9px] font-bold tracking-wider uppercase">STEP 1</p>
                              <h3 className="text-[#0F172A] font-black text-[22px] leading-snug mt-0.5">{card.title}</h3>
                            </div>
                            <div className="flex-1 flex items-center justify-center px-4 py-2">
                              <div className="w-full rounded-[32px] flex items-center justify-center bg-[#FFEDD5] overflow-hidden" style={{ aspectRatio: "4/3" }}>
                                <svg viewBox="0 0 64 64" className="w-[56px] h-[56px]">
                                  <rect x="14" y="12" width="36" height="44" rx="8" fill="#FFB347" />
                                  <rect x="20" y="20" width="24" height="4" rx="2" fill="white" opacity="0.8" />
                                  <rect x="20" y="28" width="16" height="4" rx="2" fill="white" opacity="0.6" />
                                  <circle cx="44" cy="44" r="10" fill="#FF7A45" />
                                  <path d="M40 44 L43 47 L48 41" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                                </svg>
                              </div>
                            </div>
                            <div className="px-5 pt-3 pb-8 flex items-center justify-center">
                              <button type="button" onClick={() => onPreStudy?.()} className="w-[65%] py-3 rounded-full font-extrabold text-[12px] bg-[#FFB347] text-white active:scale-[0.97] outline-none shadow-[0_4px_12px_-3px_rgba(255,179,71,0.4)]" style={{ transition: "all 200ms cubic-bezier(0.16,1,0.3,1)" }}>开始准备 ✨</button>
                            </div>
                          </div>
                        )
                      }

                      if (card.type === "advisor") {
                        return (
                          <div key={card.id} data-card-id={card.id} className={`${cardCls} bg-[#F0F7FF]`} style={{ ...cardSty, minHeight: 460 }} onMouseEnter={onE} onMouseLeave={onL}>
                            <div className="px-5 pt-5 pb-2" style={{ fontFamily: "'Nunito', 'Quicksand', 'Comic Neue', system-ui, sans-serif" }}>
                              <p className="text-[#94A3B8] text-[9px] font-bold tracking-wider uppercase">STEP 2</p>
                              <h3 className="text-[#0F172A] font-black text-[22px] leading-snug mt-0.5">{card.title}</h3>
                            </div>
                            <div className="flex-1 flex items-center justify-center px-4 py-2">
                              <div className="w-full rounded-[32px] flex items-center justify-center bg-[#DBEAFE] overflow-hidden" style={{ aspectRatio: "4/3" }}>
                                <svg viewBox="0 0 64 64" className="w-[56px] h-[56px]">
                                  <circle cx="32" cy="24" r="12" fill="#60A5FA" /><ellipse cx="32" cy="52" rx="18" ry="10" fill="#60A5FA" />
                                  <circle cx="32" cy="24" r="8" fill="#BFDBFE" /><circle cx="28" cy="22" r="2" fill="#1E3A5F" /><circle cx="36" cy="22" r="2" fill="#1E3A5F" />
                                  <path d="M29 28 Q32 31 35 28" stroke="#1E3A5F" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                                  <circle cx="46" cy="18" r="8" fill="#34D399" /><path d="M43 18 L45 20 L49 16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                                </svg>
                              </div>
                            </div>
                            <div className="px-5 pt-3 pb-8 flex items-center justify-center">
                              <button type="button" onClick={() => onAddAdvisor?.()} className="w-[65%] py-3 rounded-full font-extrabold text-[12px] bg-[#60A5FA] text-white active:scale-[0.97] outline-none shadow-[0_4px_12px_-3px_rgba(96,165,250,0.4)]" style={{ transition: "all 200ms cubic-bezier(0.16,1,0.3,1)" }}>添加顾问 💬</button>
                            </div>
                          </div>
                        )
                      }

                      if (isShowcaseTrial) {
                        return (
                          <div
                            ref={trialCardRef}
                            key={card.id}
                            data-card-id={card.id}
                            className={`${cardCls} bg-transparent`}
                            style={{ ...cardSty, minHeight: 500, overflow: "visible" }}
                            onMouseEnter={onE}
                            onMouseLeave={onL}
                          >
                            <div className="h-full rounded-[44px] border-[2.5px] border-[#FDE68A] bg-gradient-to-b from-[#F59E0B] via-[#FB923C] to-[#FDE68A] p-3 relative overflow-hidden">
                              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(#fff 1.2px, transparent 1.2px)", backgroundSize: "10px 10px" }} />
                              <div className="relative z-10 h-full rounded-[34px] bg-gradient-to-b from-[#FEC86A] to-[#FFF2CC] border border-white/40 overflow-hidden flex flex-col">
                                <div className="px-4 pt-3">
                                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF7D6] border border-[#FDE68A] text-[#9A3412] text-[11px] font-black">
                                    ⚡ 体验课
                                  </div>
                                  <h3 className="mt-2 text-[34px] leading-none font-black text-white drop-shadow-[0_2px_0_rgba(146,64,14,0.55)]">
                                    {card.title}
                                  </h3>
                                </div>
                                <div className="mt-3 px-3">
                                  <div className="rounded-[24px] overflow-hidden border-[2px] border-white/75 shadow-[0_8px_18px_-8px_rgba(0,0,0,0.35)]" style={{ aspectRatio: "1.08/1" }}>
                                    <img src={courseImages[card.id] || "/course-cover-1.png"} alt={card.title} className="w-full h-full object-cover" />
                                  </div>
                                </div>
                                <div className="mt-3 bg-[#FFFBEB] rounded-t-[22px] border-t border-[#FDE68A] px-4 py-3.5">
                                  <p className="text-[12px] font-semibold text-[#9CA3AF]">体验一节课，感受 Luna 互动课堂</p>
                                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                                    <div className="rounded-[10px] bg-white/80 border border-[#FDE68A] py-1.5 text-center">
                                      <p className="text-[10px] text-[#9CA3AF] font-bold">预计时长</p>
                                      <p className="text-[13px] text-[#9A3412] font-black">15 分钟</p>
                                    </div>
                                    <div className="rounded-[10px] bg-white/80 border border-[#FDE68A] py-1.5 text-center">
                                      <p className="text-[10px] text-[#9CA3AF] font-bold">互动任务</p>
                                      <p className="text-[13px] text-[#9A3412] font-black">10+ 次</p>
                                    </div>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={(e) => { e.stopPropagation(); handleCourseClick(card) }}
                                    className="mt-2.5 w-full h-[42px] rounded-full bg-gradient-to-r from-[#FB923C] to-[#EF4444] text-white text-[17px] font-black shadow-[0_10px_18px_-10px_rgba(239,68,68,0.75)] active:scale-[0.98] transition-all"
                                  >
                                    立即体验 →
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        )
                      }

                      const isCompleted = card.status === "completed"
                      const statusBg = isCompleted
                        ? "bg-[#34D399] text-white"
                        : isLearning ? "bg-[#6B4BFF] text-white" : isLocked ? "bg-[#CBD5E1] text-[#475569]" : "bg-[#EEF2FF] text-[#6B4BFF] border border-[#C7D2FE]"
                      const statusText = isCompleted ? "已学习 ✅" : isLocked ? "未解锁 🔒" : "去学习"
                      const btnClass = isCompleted
                        ? "bg-[#34D399] text-white shadow-[0_4px_12px_-3px_rgba(52,211,153,0.4)]"
                        : isLearning
                          ? "bg-[#6B4BFF] text-white shadow-[0_4px_12px_-3px_rgba(107,75,255,0.4)]"
                          : isLocked
                            ? "bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed"
                            : "bg-transparent text-[#6B4BFF] border-2 border-[#6B4BFF] hover:bg-[#6B4BFF]/5"
                      const btnText = isCompleted ? "查看报告 →" : isLearning ? "去学习 →" : isLocked ? "敬请期待" : "去学习"

                      return (
                        <div
                          key={card.id}
                          data-card-id={card.id}
                          className={`${cardCls} bg-white`}
                          style={{ ...cardSty, minHeight: isTrialCourse ? 520 : isLearning ? 500 : 460 }}
                          onMouseEnter={onE}
                          onMouseLeave={onL}
                          onClick={() => {
                            if (isLocked) setShowLockedCourseModal(true)
                          }}
                        >
                          {/* 顶部：Lesson + 标题 */}
                          <div className="px-5 pt-5 pb-2" style={{ fontFamily: "'Nunito', 'Quicksand', 'Comic Neue', system-ui, sans-serif" }}>
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-[#94A3B8] text-[9px] font-bold tracking-wider uppercase">{card.subtitle}</p>
                              {isTrialCourse && (
                                <span className="px-2.5 py-1 rounded-full text-[10px] font-black tracking-wide bg-[#FEF3C7] text-[#B45309] border border-[#FCD34D]">
                                  体验课
                                </span>
                              )}
                            </div>
                            <h3 className="text-[#0F172A] font-black text-[22px] leading-snug mt-0.5">{card.title}</h3>
                            {homeState === "trial" && courseBriefs[card.id] && (
                              <p className="text-[11px] font-semibold text-[#64748B] leading-relaxed mt-1.5 line-clamp-2">
                                {courseBriefs[card.id]}
                              </p>
                            )}
                          </div>
                          {/* 中部：封面居中 */}
                          <div className="flex-1 flex items-center justify-center px-4 py-2">
                            <div className="w-full rounded-[32px] overflow-hidden" style={{ aspectRatio: "4/3" }}>
                              <img src={courseImages[card.id] || "/course-cover-1.png"} alt={card.title} className="w-full h-full object-cover" />
                            </div>
                          </div>
                          {/* 底部：状态图标 */}
                          <div className="px-5 pt-3 pb-8 flex items-center justify-center">
                            {isLocked ? (
                              <div className="w-[48px] h-[48px] rounded-full bg-[#F1F5F9] flex items-center justify-center">
                                <svg viewBox="0 0 24 24" className="w-[24px] h-[24px] text-[#CBD5E1]" fill="currentColor">
                                  <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1v2z" />
                                </svg>
                              </div>
                            ) : isCompleted ? (
                              <div className="flex items-center gap-2 cursor-pointer" onClick={(e) => { e.stopPropagation(); handleCourseClick(card) }}>
                                <div className="w-[32px] h-[32px] rounded-full bg-[#34D399] flex items-center justify-center">
                                  <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] text-white" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M5 13l4 4L19 7" />
                                  </svg>
                                </div>
                                <span className="text-[#34D399] font-extrabold text-[14px]">已学习</span>
                              </div>
                            ) : isLearning ? (
                              <button type="button" onClick={(e) => { e.stopPropagation(); handleCourseClick(card) }} className="w-[52px] h-[52px] rounded-full bg-[#6B4BFF] flex items-center justify-center active:scale-[0.93] shadow-[0_4px_16px_-3px_rgba(107,75,255,0.5)]" style={{ transition: "all 200ms cubic-bezier(0.16,1,0.3,1)" }}>
                                <svg viewBox="0 0 24 24" className="w-[26px] h-[26px] text-white ml-[2px]" fill="currentColor">
                                  <path d="M8 5v14l11-7z" />
                                </svg>
                              </button>
                            ) : (
                              <button type="button" onClick={(e) => { e.stopPropagation(); handleCourseClick(card) }} className="w-[52px] h-[52px] rounded-full bg-transparent border-[2.5px] border-[#6B4BFF] flex items-center justify-center active:scale-[0.93]" style={{ transition: "all 200ms cubic-bezier(0.16,1,0.3,1)" }}>
                                <svg viewBox="0 0 24 24" className="w-[26px] h-[26px] text-[#6B4BFF] ml-[2px]" fill="currentColor">
                                  <path d="M8 5v14l11-7z" />
                                </svg>
                              </button>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )})}
            </div>
          </div>

        </div>

        {/* ===== 状态切换器（可拖拽） ===== */}
        <div
          ref={switcherRef}
          className={`z-30 flex items-center gap-1.5 bg-white/20 backdrop-blur-md rounded-full p-1 border border-white/25 shadow-lg ${isSwitcherDragging ? "cursor-grabbing" : ""}`}
          style={
            switcherCentered
              ? { position: "absolute", bottom: 60, left: "50%", transform: "translateX(-50%)" }
              : { position: "fixed", left: switcherPos.x, top: switcherPos.y }
          }
        >
          <div
            className="flex items-center justify-center w-[24px] h-[24px] rounded-full bg-white/15 cursor-grab flex-shrink-0 hover:bg-white/25 transition-colors"
            onMouseDown={onSwitcherMouseDown}
          >
            <svg viewBox="0 0 16 16" className="w-[12px] h-[12px] text-white/60">
              <circle cx="5" cy="4" r="1.2" fill="currentColor" /><circle cx="11" cy="4" r="1.2" fill="currentColor" />
              <circle cx="5" cy="8" r="1.2" fill="currentColor" /><circle cx="11" cy="8" r="1.2" fill="currentColor" />
              <circle cx="5" cy="12" r="1.2" fill="currentColor" /><circle cx="11" cy="12" r="1.2" fill="currentColor" />
            </svg>
          </div>
          {HOME_STATE_OPTIONS.map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => setHomeState(opt.key)}
              className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold transition-all duration-200 whitespace-nowrap ${
                homeState === opt.key
                  ? "bg-white text-[#5B6BC0] shadow-sm"
                  : "text-white/80 hover:bg-white/15"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Bottom branding */}
        <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-2 opacity-70 z-20">
          <div className="w-[20px] h-[20px] rounded-full overflow-hidden">
            <svg viewBox="0 0 32 32" className="w-full h-full"><circle cx="16" cy="16" r="16" fill="#FFE0BD" /><ellipse cx="16" cy="10" rx="10" ry="8" fill="#C45C26" /><circle cx="11" cy="16" r="2" fill="#333" /><circle cx="21" cy="16" r="2" fill="#333" /><path d="M12 21 Q16 24 20 21" stroke="#E57373" strokeWidth="1.5" fill="none" strokeLinecap="round" /></svg>
          </div>
          <span className="text-white/60 font-bold tracking-wide text-[10px]">Luna口语</span>
        </div>

        {showLockedCourseModal && (
          <div className="absolute inset-0 z-[58] flex items-center justify-center px-6">
            <button
              type="button"
              aria-label="关闭弹窗"
              className="absolute inset-0 bg-black/36 backdrop-blur-[1px]"
              onClick={() => setShowLockedCourseModal(false)}
            />
            <div className="relative w-full max-w-[380px] rounded-[24px] bg-white border border-white/70 shadow-[0_24px_56px_-18px_rgba(0,0,0,0.35)] px-6 py-6">
              <div className="mx-auto w-[52px] h-[52px] rounded-full bg-[#EEE9FF] flex items-center justify-center">
                <svg className="w-6 h-6 text-[#7C3AED]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c1.657 0 3-1.567 3-3.5S13.657 4 12 4 9 5.567 9 7.5m3 3c-2.761 0-5 1.79-5 4v1.5h10V14.5c0-2.21-2.239-4-5-4z" />
                </svg>
              </div>
              <h3 className="mt-3 text-center text-[19px] font-black text-[#1F2937]">解锁所有年包课程</h3>
              <p className="mt-2 text-center text-[13px] leading-[1.55] font-medium text-[#6B7280]">
                当前课程暂未解锁。升级年包后可立即解锁所有课程，
                <br />
                同时解锁全部课程报告与更详细学习分析。
              </p>
              <div className="mt-5 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowLockedCourseModal(false)}
                  className="flex-1 h-[42px] rounded-full border border-[#D1D5DB] text-[#6B7280] text-[13px] font-bold hover:bg-[#F9FAFB]"
                >
                  稍后再说
                </button>
                <button
                  type="button"
                  onClick={() => { setShowLockedCourseModal(false); onUpgradeAnnual?.() }}
                  className="flex-1 h-[42px] rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white text-[13px] font-bold shadow-[0_10px_18px_-8px_rgba(124,58,237,0.55)]"
                >
                  购买年卡
                </button>
              </div>
            </div>
          </div>
        )}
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
                    {guideStep === 1 ? "先完成家长引导课" : "体验课马上开始"}
                  </h4>
                  <p className="text-[12px] text-[#64748B] font-medium leading-relaxed">
                    {guideStep === 1
                      ? "请先完成家长引导课：添加学习顾问、建立学习档案、填写学生英文名，再开始体验课会更顺畅。"
                      : "已为你准备好体验课卡片，点击立即学习即可开始第一节体验课。"}
                  </p>
                </div>
              </div>

              {/* 按钮 */}
              <div className="flex gap-2.5 mt-0.5">
                <button
                  type="button"
                  onClick={() => {
                    if (guideStep === 1) {
                      setHomeState("trial-showcase")
                      setGuideStep(2)
                      return
                    }
                    setGuideStep(0)
                    onGuideDone?.()
                  }}
                  className="flex-1 h-[38px] rounded-[12px] bg-[#F1F5F9] text-[#64748B] text-[13px] font-bold hover:bg-[#E2E8F0] active:scale-[0.97] transition-all"
                >
                  {guideStep === 1 ? "下一个" : "退出"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (guideStep === 1) {
                      setHomeState("trial-showcase")
                      setGuideStep(2)
                      return
                    }
                    const trialCourse = cardGroups
                      .flatMap((group) => group.cards)
                      .find((item) => item.type === "course" && item.subtitle === "体验课")
                    setGuideStep(0)
                    onGuideDone?.()
                    if (trialCourse) {
                      handleCourseClick(trialCourse)
                      return
                    }
                    onGuidePreStudy?.()
                  }}
                  className="flex-1 h-[38px] rounded-[12px] bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white text-[13px] font-bold shadow-[0_4px_16px_-4px_rgba(124,58,237,0.4)] hover:-translate-y-0.5 active:scale-[0.97] transition-all"
                >
                  立即学习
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
