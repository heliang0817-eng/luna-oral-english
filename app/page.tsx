"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import { SplashPage } from "@/components/pages/splash-page"
import { HomePage } from "@/components/pages/home-page"
import { LoginPage } from "@/components/pages/login-page"
import { TestIntroPage } from "@/components/pages/test-intro-page"
import { TestPage } from "@/components/pages/test-page"
import { LevelConfirmPage } from "@/components/pages/level-confirm-page"
import { ProfilePage } from "@/components/pages/profile-page"
import { StudyManagePage } from "@/components/pages/study-manage-page"
import { StudySettingsPage } from "@/components/pages/study-settings-page"
import { LeaveRequestPage } from "@/components/pages/leave-request-page"
import { StudyPlanPage } from "@/components/pages/study-plan-page"
import { ManageRecordsPage } from "@/components/pages/manage-records-page"
import { AddAdvisorPage } from "@/components/pages/add-advisor-page"
import { PreStudyPage } from "@/components/pages/pre-study-page"
import { EditProfilePage } from "@/components/pages/edit-profile-page"
import { SettingsPage } from "@/components/pages/settings-page"
import { AccountManagePage } from "@/components/pages/account-manage-page"
import { LevelPage } from "@/components/pages/level-page"
import { LevelSelectPage } from "@/components/pages/level-select-page"
import { CourseIntroPage } from "@/components/pages/course-intro-page"
import { CourseReportPage } from "@/components/pages/course-report-page"
import { PostClassReportPage } from "@/components/pages/post-class-report-page"
import { AnnualPackagePage } from "@/components/pages/annual-package-page"
import { TrialClaimSuccessPage } from "@/components/pages/trial-claim-success-page"
import { PageType, Student, demoStudents, ALL_PAGES } from "@/lib/demo-state"

function getPageFromHash(): PageType {
  if (typeof window === "undefined") return "splash"
  const hash = window.location.hash.replace("#", "")
  if (hash && ALL_PAGES.includes(hash as PageType)) return hash as PageType
  return "splash"
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>("splash")
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)
  const [isFirstLogin, setIsFirstLogin] = useState(true)
  const [showGuide, setShowGuide] = useState(true)
  const [hasCollectedInfo, setHasCollectedInfo] = useState(false)
  const [scrollToUnit, setScrollToUnit] = useState<number | null>(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [hasPurchased, setHasPurchased] = useState(true)
  const [debugGuideMode, setDebugGuideMode] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState<{ title: string; subtitle: string; level: string; cover: string; canStart: boolean } | null>(null)

  const loginRequiredPages: PageType[] = ["home", "profile", "study-manage", "study-settings", "leave-request", "study-plan", "manage-records", "add-advisor", "pre-study", "edit-profile", "settings", "account-manage", "level-confirm", "level", "level-select", "course-intro"]

  useEffect(() => {
    const initial = getPageFromHash()
    if (initial !== "splash") {
      if (loginRequiredPages.includes(initial) && !isLoggedIn) {
        setCurrentPage("login")
        window.location.hash = "login"
      } else {
        setCurrentPage(initial)
      }
    }

    const onHashChange = () => {
      const page = getPageFromHash()
      if (loginRequiredPages.includes(page) && !isLoggedIn) {
        setCurrentPage("login")
        window.location.hash = "login"
        return
      }
      setCurrentPage(page)
    }
    window.addEventListener("hashchange", onHashChange)
    return () => window.removeEventListener("hashchange", onHashChange)
  }, [isLoggedIn])
  
  // 导航面板拖拽状态
  const [panelPosition, setPanelPosition] = useState({ x: 16, y: 16 })
  const [isDragging, setIsDragging] = useState(false)
  const dragOffset = useRef({ x: 0, y: 0 })
  
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    setIsDragging(true)
    dragOffset.current = {
      x: e.clientX - panelPosition.x,
      y: e.clientY - panelPosition.y
    }
  }, [panelPosition])
  
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return
    setPanelPosition({
      x: e.clientX - dragOffset.current.x,
      y: e.clientY - dragOffset.current.y
    })
  }, [isDragging])
  
  const handleMouseUp = useCallback(() => {
    setIsDragging(false)
  }, [])
  
  // 页面导航函数
  const navigateTo = (page: PageType) => {
    if (page !== "home") setScrollToUnit(null)
    setCurrentPage(page)
    window.location.hash = page
  }
  
  const handleLoginSuccess = () => {
    setIsLoggedIn(true)
    if (!hasCollectedInfo) {
      navigateTo("test-intro")
    } else {
      navigateTo("home")
    }
  }

  const handleTestComplete = () => {
    setHasCollectedInfo(true)
    navigateTo("level-confirm")
  }

  const handleTestSkip = () => {
    setHasCollectedInfo(true)
    navigateTo("home")
  }
  
  // 处理退出登录
  const handleLogout = () => {
    setIsLoggedIn(false)
    setSelectedStudent(null)
    navigateTo("login")
  }
  
  // 根据当前页面渲染对应组件
  const renderPage = () => {
    switch (currentPage) {
      case "splash":
        return (
          <SplashPage onFinish={() => navigateTo("login")} />
        )

      case "home":
        return (
          <HomePage 
            onViewProfile={() => navigateTo("profile")}
            onViewLevel={() => navigateTo("level")}
            onAddAdvisor={() => navigateTo("add-advisor")}
            onPreStudy={() => navigateTo("pre-study")}
            onUpgradeAnnual={() => navigateTo("annual-package")}
            onCourseClick={(info) => { setSelectedCourse(info); navigateTo("course-intro") }}
            scrollToUnit={scrollToUnit}
            showWelcome={isFirstLogin}
            onWelcomeDone={() => setIsFirstLogin(false)}
            showGuide={showGuide}
            onGuideDone={() => setShowGuide(false)}
            onGuidePreStudy={() => navigateTo("pre-study")}
            onGuideAddAdvisor={() => navigateTo("add-advisor")}
            debugGuideMode={debugGuideMode}
            hasPurchased={hasPurchased}
          />
        )
      
      case "login":
        return (
          <LoginPage 
            onBack={() => navigateTo("splash")}
            onSuccess={handleLoginSuccess}
          />
        )
      
      case "test-intro":
        return (
          <TestIntroPage 
            onBack={handleTestSkip}
            onStartTest={() => navigateTo("test")}
            onSkip={handleTestSkip}
            student={selectedStudent}
          />
        )
      
      case "test":
        return (
          <TestPage 
            onBack={handleTestSkip}
            onComplete={handleTestComplete}
          />
        )

      case "level-confirm":
        return (
          <LevelConfirmPage
            onConfirm={() => navigateTo("trial-claim-success")}
          />
        )

      case "trial-claim-success":
        return (
          <TrialClaimSuccessPage
            onBack={() => navigateTo("level-confirm")}
            onClose={() => navigateTo("home")}
            onAddAdvisor={() => navigateTo("add-advisor")}
          />
        )
      
      case "level":
        return (
          <LevelPage
            onBack={() => navigateTo("home")}
            onUnitClick={(unitId) => { setScrollToUnit(unitId); navigateTo("home") }}
            onLevelSelect={() => navigateTo("level-select")}
          />
        )

      case "level-select":
        return (
          <LevelSelectPage
            onBack={() => navigateTo("level")}
            currentLevel="L2"
            onSelectLevel={() => navigateTo("level")}
          />
        )

      case "add-advisor":
        return (
          <AddAdvisorPage
            onBack={() => navigateTo("home")}
            onComplete={() => navigateTo("home")}
          />
        )

      case "pre-study":
        return (
          <PreStudyPage
            onBack={() => navigateTo("home")}
            onAddAdvisor={() => navigateTo("add-advisor")}
            onStudyPlan={() => navigateTo("study-plan")}
          />
        )
      
      case "profile":
        return (
          <ProfilePage 
            onBack={() => navigateTo("home")}
            onViewStudyManage={() => navigateTo("study-manage")}
            onEditProfile={() => navigateTo("edit-profile")}
            onSettings={() => navigateTo("settings")}
          />
        )

      case "edit-profile":
        return (
          <EditProfilePage
            onBack={() => navigateTo("home")}
          />
        )

      case "settings":
        return (
          <SettingsPage
            onBack={() => navigateTo("home")}
            onLogout={handleLogout}
            onAccountManage={() => navigateTo("account-manage")}
          />
        )

      case "account-manage":
        return (
          <AccountManagePage
            onBack={() => navigateTo("home")}
            onLogout={handleLogout}
          />
        )
      
      case "study-manage":
        return (
          <StudyManagePage
            onBack={() => navigateTo("home")}
            onManage={() => navigateTo("study-settings")}
            onRecords={() => navigateTo("manage-records")}
          />
        )

      case "manage-records":
        return (
          <ManageRecordsPage
            onBack={() => navigateTo("home")}
          />
        )

      case "study-settings":
        return (
          <StudySettingsPage
            onBack={() => navigateTo("home")}
            onLeaveRequest={() => navigateTo("leave-request")}
            onStudyPlan={() => navigateTo("study-plan")}
          />
        )

      case "leave-request":
        return (
          <LeaveRequestPage
            onBack={() => navigateTo("home")}
          />
        )

      case "study-plan":
        return (
          <StudyPlanPage
            onBack={() => navigateTo("home")}
          />
        )
      
      case "course-intro":
        return (
          <CourseIntroPage
            onBack={() => navigateTo("home")}
            onStart={() => {
              const isTrialCourse = selectedCourse?.subtitle === "体验课" || selectedCourse?.title.includes("体验课")
              navigateTo(isTrialCourse ? "course-report" : "home")
            }}
            courseTitle={selectedCourse?.title ?? ""}
            courseSubtitle={selectedCourse?.subtitle ?? ""}
            courseLevel={selectedCourse?.level ?? "L2"}
            coverImage={selectedCourse?.cover ?? "/course-cover-1.png"}
            canStart={selectedCourse?.canStart ?? false}
          />
        )

      case "course-report":
        return (
          <CourseReportPage
            onBack={() => navigateTo("home")}
            courseTitle={selectedCourse?.title}
            onUpgradeAnnual={() => navigateTo("annual-package")}
          />
        )

      case "post-class-report":
        return (
          <PostClassReportPage
            onBack={() => navigateTo("home")}
          />
        )

      case "annual-package":
        return (
          <AnnualPackagePage
            onBack={() => navigateTo("course-report")}
            onPay={() => navigateTo("home")}
          />
        )

      default:
        return <HomePage onViewProfile={() => navigateTo("profile")} onViewLevel={() => navigateTo("level")} onAddAdvisor={() => navigateTo("add-advisor")} onPreStudy={() => navigateTo("pre-study")} scrollToUnit={scrollToUnit} />
    }
  }
  
  const pageList: { key: PageType; label: string }[] = [
    { key: "splash", label: "1. 加载页" },
    { key: "login", label: "2. 登录注册" },
    { key: "home", label: "3. 首页" },
    { key: "test-intro", label: "4. 信息收集引导" },
    { key: "test", label: "5. 基础信息收集" },
    { key: "level-confirm", label: "6. 定级确认" },
    { key: "trial-claim-success", label: "7. 领取成功引导" },
    { key: "level", label: "8. 级别" },
    { key: "level-select", label: "9. 级别选择" },
    { key: "profile", label: "10. 个人中心" },
    { key: "study-manage", label: "11. 学习管理" },
    { key: "study-settings", label: "12. 学习设置" },
    { key: "leave-request", label: "13. 请假申请" },
    { key: "study-plan", label: "14. 学习计划" },
    { key: "manage-records", label: "15. 管理记录" },
    { key: "add-advisor", label: "16. 添加学习顾问" },
    { key: "pre-study", label: "17. 学前准备" },
    { key: "edit-profile", label: "18. 编辑资料" },
    { key: "settings", label: "19. 设置" },
    { key: "account-manage", label: "20. 账户管理" },
    { key: "course-report", label: "21. 课程报告" },
    { key: "post-class-report", label: "22. 课后报告" },
    { key: "annual-package", label: "23. 年包购买" },
  ]
  
  return (
    <div 
      className="min-h-screen bg-background flex items-center justify-center overflow-hidden relative"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {renderPage()}
      
      {/* 页面切换导航面板 - 可拖拽 */}
      <div 
        className={`fixed z-50 bg-white/30 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 p-3 max-w-[200px] ${isDragging ? 'cursor-grabbing' : ''}`}
        style={{ left: panelPosition.x, top: panelPosition.y }}
        role="navigation"
        aria-label="页面导航"
      >
        <div 
          className="text-xs font-semibold text-white/80 mb-2 px-1 cursor-grab select-none"
          onMouseDown={handleMouseDown}
        >
          页面导航
        </div>
        <div className="flex flex-col gap-1">
          {pageList.map((page) => (
            <button
              key={page.key}
              type="button"
              onClick={() => navigateTo(page.key)}
              aria-current={currentPage === page.key ? "page" : undefined}
              className={`text-left text-xs px-2 py-1.5 rounded-lg transition-colors ${
                currentPage === page.key
                  ? "bg-white/90 text-[#5B6BC0] font-medium shadow-sm"
                  : "hover:bg-white/50 text-white/90"
              }`}
            >
              {page.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setDebugGuideMode((prev) => !prev)}
            className={`mt-1 text-left text-xs px-2 py-1.5 rounded-lg transition-colors ${
              debugGuideMode
                ? "bg-[#FDE68A] text-[#92400E] font-medium"
                : "bg-white/35 text-white/90 hover:bg-white/50"
            }`}
          >
            引导调试：{debugGuideMode ? "开" : "关"}
          </button>
        </div>
      </div>
    </div>
  )
}
