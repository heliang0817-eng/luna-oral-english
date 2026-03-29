"use client"

import { useState, useRef, useCallback } from "react"
import { SplashPage } from "@/components/pages/splash-page"
import { HomePage } from "@/components/pages/home-page"
import { LoginPage } from "@/components/pages/login-page"
import { TestIntroPage } from "@/components/pages/test-intro-page"
import { TestPage } from "@/components/pages/test-page"
import { CourseMapPage } from "@/components/pages/course-map-page"
import { ProfilePage } from "@/components/pages/profile-page"
import { StudyManagePage } from "@/components/pages/study-manage-page"
import { StudySettingsPage } from "@/components/pages/study-settings-page"
import { LeaveRequestPage } from "@/components/pages/leave-request-page"
import { StudyPlanPage } from "@/components/pages/study-plan-page"
import { ManageRecordsPage } from "@/components/pages/manage-records-page"
import { AddAdvisorPage } from "@/components/pages/add-advisor-page"
import { PreStudyPage } from "@/components/pages/pre-study-page"
import { PageType, Student, demoStudents } from "@/lib/demo-state"

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>("splash")
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)
  const [isFirstLogin, setIsFirstLogin] = useState(true)
  const [showGuide, setShowGuide] = useState(true)
  const [hasCollectedInfo, setHasCollectedInfo] = useState(false)
  const [pendingDestination, setPendingDestination] = useState<PageType | null>(null)
  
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
    setCurrentPage(page)
  }
  
  const navigateWithInfoGate = (dest: PageType) => {
    if (hasCollectedInfo) {
      navigateTo(dest)
    } else {
      setPendingDestination(dest)
      navigateTo("test-intro")
    }
  }

  const handleTestComplete = () => {
    setHasCollectedInfo(true)
    const dest = pendingDestination || "course-map"
    setPendingDestination(null)
    navigateTo(dest)
  }

  const handleTestSkip = () => {
    setHasCollectedInfo(true)
    const dest = pendingDestination || "home"
    setPendingDestination(null)
    navigateTo(dest)
  }
  
  // 处理退出登录
  const handleLogout = () => {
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
            onViewCourseMap={() => navigateWithInfoGate("course-map")}
            onViewProfile={() => navigateTo("profile")}
            onAddAdvisor={() => navigateWithInfoGate("add-advisor")}
            onPreStudy={() => navigateWithInfoGate("pre-study")}
            onCourseClick={() => navigateWithInfoGate("course-map")}
            showWelcome={isFirstLogin}
            onWelcomeDone={() => setIsFirstLogin(false)}
            showGuide={showGuide}
            onGuideDone={() => setShowGuide(false)}
            onGuidePreStudy={() => navigateTo("pre-study")}
            onGuideAddAdvisor={() => navigateTo("add-advisor")}
          />
        )
      
      case "login":
        return (
          <LoginPage 
            onBack={() => navigateTo("splash")}
            onSuccess={() => navigateTo("home")}
          />
        )
      
      case "test-intro":
        return (
          <TestIntroPage 
            onBack={() => navigateTo("home")}
            onStartTest={() => navigateTo("test")}
            onSkip={handleTestSkip}
            student={selectedStudent}
          />
        )
      
      case "test":
        return (
          <TestPage 
            onBack={() => navigateTo("home")}
            onComplete={handleTestComplete}
          />
        )
      
      case "course-map":
        return (
          <CourseMapPage 
            student={selectedStudent || demoStudents[0]}
            onLogout={handleLogout}
            onBack={() => navigateTo("home")}
            onAddAdvisor={() => navigateTo("add-advisor")}
            onPreStudy={() => navigateTo("pre-study")}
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
      
      default:
        return <HomePage onViewCourseMap={() => navigateWithInfoGate("course-map")} onViewProfile={() => navigateTo("profile")} onAddAdvisor={() => navigateWithInfoGate("add-advisor")} onPreStudy={() => navigateWithInfoGate("pre-study")} onCourseClick={() => navigateWithInfoGate("course-map")} />
    }
  }
  
  const pageList: { key: PageType; label: string }[] = [
    { key: "splash", label: "1. 加载页" },
    { key: "login", label: "2. 登录注册" },
    { key: "home", label: "3. 首页" },
    { key: "test-intro", label: "4. 信息收集引导" },
    { key: "test", label: "5. 基础信息收集" },
    { key: "course-map", label: "6. 课程地图" },
    { key: "profile", label: "7. 个人中心" },
    { key: "study-manage", label: "8. 学习管理" },
    { key: "study-settings", label: "9. 学习设置" },
    { key: "leave-request", label: "10. 请假申请" },
    { key: "study-plan", label: "11. 学习计划" },
    { key: "manage-records", label: "12. 管理记录" },
    { key: "add-advisor", label: "13. 添加学习顾问" },
    { key: "pre-study", label: "14. 学前准备" },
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
        </div>
      </div>
    </div>
  )
}
