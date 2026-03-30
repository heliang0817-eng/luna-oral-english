"use client"

import { useState, useEffect } from "react"
import { TabletLayout } from "@/components/tablet-layout"

interface PreStudyPageProps {
  onBack: () => void
  onAddAdvisor: () => void
  onStudyPlan: () => void
  advisorDone?: boolean
  profileDone?: boolean
}

type TaskId = "advisor" | "profile" | "reminder" | "name" | "device"

interface PrepTask {
  id: TaskId
  title: string
  desc: string
  step: number
}

const tasks: PrepTask[] = [
  { id: "advisor", step: 1, title: "添加学习顾问", desc: "添加专属顾问，获取 1 对 1 答疑服务" },
  { id: "profile", step: 2, title: "建立学习档案", desc: "回答几个小问题，让我们更了解小朋友" },
  { id: "reminder", step: 3, title: "预约学习时间", desc: "分别选择每周两节内容的学习时间" },
  { id: "name", step: 4, title: "填写学生英文名", desc: "课堂互动中老师会用英文名称呼" },
  { id: "device", step: 5, title: "检测学习设备", desc: "确保设备满足上课要求" },
]

const palette: Record<TaskId, { main: string; light: string; glow: string }> = {
  advisor: { main: "#3B82F6", light: "#EFF6FF", glow: "rgba(59,130,246,0.15)" },
  profile: { main: "#7C3AED", light: "#F5F3FF", glow: "rgba(124,58,237,0.15)" },
  reminder: { main: "#F59E0B", light: "#FFFBEB", glow: "rgba(245,158,11,0.15)" },
  name: { main: "#EC4899", light: "#FDF2F8", glow: "rgba(236,72,153,0.15)" },
  device: { main: "#10B981", light: "#ECFDF5", glow: "rgba(16,185,129,0.15)" },
}

function TaskIcon({ id }: { id: TaskId }) {
  switch (id) {
    case "advisor":
      return (<svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><line x1="19" y1="8" x2="19" y2="14" /><line x1="22" y1="11" x2="16" y2="11" /></svg>)
    case "profile":
      return (<svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6" /><path d="M16 13H8" /><path d="M16 17H8" /><path d="M10 9H8" /></svg>)
    case "reminder":
      return (<svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>)
    case "name":
      return (<svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" /></svg>)
    case "device":
      return (<svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>)
  }
}

export function PreStudyPage({ onBack, onAddAdvisor, onStudyPlan, advisorDone = false, profileDone = false }: PreStudyPageProps) {
  const [completedIds, setCompletedIds] = useState<Set<TaskId>>(() => {
    const initial = new Set<TaskId>()
    if (advisorDone) initial.add("advisor")
    if (profileDone) initial.add("profile")
    return initial
  })

  const [showProfileModal, setShowProfileModal] = useState(false)
  const [showNameModal, setShowNameModal] = useState(false)
  const [englishName, setEnglishName] = useState("")
  const [savedName, setSavedName] = useState("")
  const [showDeviceModal, setShowDeviceModal] = useState(false)
  const [deviceChecking, setDeviceChecking] = useState(false)
  const [deviceResult, setDeviceResult] = useState<null | { os: string; model: string; pass: boolean }>(null)
  const [simulateFail, setSimulateFail] = useState(false)

  const markDone = (id: TaskId) => setCompletedIds(prev => new Set(prev).add(id))

  const handleTaskClick = (task: PrepTask) => {
    if (completedIds.has(task.id) && task.id !== "profile" && task.id !== "device") return
    switch (task.id) {
      case "advisor": onAddAdvisor(); break
      case "profile": setShowProfileModal(true); break
      case "reminder": onStudyPlan(); break
      case "name": setShowNameModal(true); break
      case "device":
        setShowDeviceModal(true)
        setDeviceChecking(true)
        setDeviceResult(null)
        break
    }
  }

  useEffect(() => {
    if (!deviceChecking) return
    const timer = setTimeout(() => {
      setDeviceChecking(false)
      const ua = navigator.userAgent
      let os = "未知系统"
      let model = "未知设备"
      if (/Mac OS X/.test(ua)) {
        const ver = ua.match(/Mac OS X ([\d_.]+)/)
        os = `macOS ${ver ? ver[1].replace(/_/g, ".") : ""}`
        model = /MacBook/.test(ua) ? "MacBook" : "Mac"
      } else if (/Windows/.test(ua)) {
        const ver = ua.match(/Windows NT ([\d.]+)/)
        os = `Windows ${ver ? ver[1] : ""}`
        model = "PC"
      } else if (/iPad/.test(ua)) {
        os = "iPadOS"; model = "iPad"
      } else if (/iPhone/.test(ua)) {
        os = "iOS"; model = "iPhone"
      } else if (/Android/.test(ua)) {
        os = "Android"; model = "Android 设备"
      }
      setDeviceResult({ os, model, pass: !simulateFail })
    }, 2200)
    return () => clearTimeout(timer)
  }, [deviceChecking, simulateFail])

  const doneCount = completedIds.size
  const totalCount = tasks.length
  const allDone = doneCount === totalCount

  return (
    <TabletLayout noBg>
      <div className="absolute inset-0 overflow-hidden" style={{ background: "linear-gradient(160deg, #C5BEF0 0%, #D0C9F5 40%, #DDD6FE 70%, #E8E4F8 100%)" }} />
      {/* 柔和背景装饰 */}
      <div className="absolute top-[10%] left-[5%] w-[280px] h-[280px] rounded-full opacity-20 pointer-events-none" style={{ background: "radial-gradient(circle, #A78BFA 0%, transparent 70%)" }} />
      <div className="absolute bottom-[5%] right-[8%] w-[200px] h-[200px] rounded-full opacity-15 pointer-events-none" style={{ background: "radial-gradient(circle, #7C3AED 0%, transparent 70%)" }} />

      <div className="relative z-10 h-full flex flex-col font-sans">
        {/* 顶部 */}
        <header className="flex items-center gap-4 px-8 pt-4 pb-2 flex-shrink-0">
          <button type="button" aria-label="返回" onClick={onBack} className="w-[42px] h-[42px] rounded-full bg-white/25 backdrop-blur-md border border-white/30 flex items-center justify-center hover:bg-white/35 transition-all duration-300 active:scale-95">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
          </button>
          <h1 className="text-[20px] font-black text-white tracking-tight flex-1 drop-shadow-sm">学前准备</h1>
          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/25">
            <div className="flex">
              {tasks.map((t) => (
                <div key={t.id} className={`w-[8px] h-[8px] rounded-full -ml-[2px] first:ml-0 border border-white/50 transition-colors duration-500 ${completedIds.has(t.id) ? "bg-white" : "bg-white/25"}`} />
              ))}
            </div>
            <span className="text-[11px] font-bold text-white/90">{doneCount}/{totalCount}</span>
          </div>
        </header>

        {/* 主体 */}
        <div className="flex-1 flex px-8 pb-4 gap-5 min-h-0">
          {/* 左侧 — 视觉面板 */}
          <div className="w-[36%] flex flex-col gap-3">
            <div className="flex-1 bg-white/80 backdrop-blur-2xl rounded-[24px] border border-white/70 shadow-[0_12px_32px_-8px_rgba(124,58,237,0.1)] flex flex-col items-center justify-center px-5 py-4 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-white/50 via-transparent to-[#F5F3FF]/30 pointer-events-none" />

              <div className="relative z-10 flex flex-col items-center w-full">
                {/* 步骤缩略 */}
                <div className="flex flex-col gap-2 w-full mb-4">
                  {tasks.map((t, i) => {
                    const done = completedIds.has(t.id)
                    const p = palette[t.id]
                    return (
                      <div key={t.id} className="flex items-center gap-2.5">
                        <div className="w-[24px] h-[24px] rounded-[7px] flex items-center justify-center flex-shrink-0 transition-all duration-500" style={{ backgroundColor: done ? p.main : p.light, color: done ? "white" : p.main }}>
                          {done ? (
                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                          ) : (
                            <span className="text-[10px] font-black">{i + 1}</span>
                          )}
                        </div>
                        <div className={`flex-1 h-[3px] rounded-full transition-all duration-700 ${done ? "" : "bg-[#E2E8F0]"}`} style={done ? { background: `linear-gradient(90deg, ${p.main}, ${p.main}80)` } : undefined} />
                      </div>
                    )
                  })}
                </div>

                {/* 进度环 */}
                <div className="relative w-[80px] h-[80px] mb-3">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
                    <circle cx="40" cy="40" r="33" fill="none" stroke="#EDE9FE" strokeWidth="7" />
                    <circle cx="40" cy="40" r="33" fill="none" stroke={allDone ? "#34D399" : "#7C3AED"} strokeWidth="7" strokeDasharray={`${(doneCount / totalCount) * 207.3} 207.3`} strokeLinecap="round" className="transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-[20px] font-black text-[#1A1A2E] leading-none">{Math.round((doneCount / totalCount) * 100)}%</span>
                  </div>
                </div>

                <h2 className="text-[15px] font-black text-[#1A1A2E] mb-0.5 text-center">
                  {allDone ? "准备就绪 🎉" : "学前准备清单"}
                </h2>
                <p className="text-[10px] text-[#8B8BA0] font-medium text-center leading-relaxed">
                  {allDone ? "全部完成，可以正式开始了" : "完成所有事项后开启学习"}
                </p>
              </div>
            </div>

            {allDone && (
              <button type="button" onClick={onBack} className="w-full h-[42px] rounded-[12px] bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white text-[13px] font-bold shadow-[0_8px_24px_-6px_rgba(124,58,237,0.4)] active:scale-[0.98] transition-all duration-300">
                开始学习 →
              </button>
            )}
          </div>

          {/* 右侧 — 任务列表 */}
          <div className="flex-1 flex flex-col gap-2">
            {tasks.map((task) => {
              const done = completedIds.has(task.id)
              const p = palette[task.id]
              return (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => handleTaskClick(task)}
                  className={`w-full flex-1 rounded-[18px] px-5 flex items-center gap-4 text-left transition-all duration-300 group relative overflow-hidden ${
                    done
                      ? "bg-white/50 backdrop-blur-md border border-white/50"
                      : "bg-white/90 backdrop-blur-2xl border border-white/70 hover:-translate-y-0.5"
                  }`}
                  style={{ boxShadow: done ? "none" : `0 4px 20px -4px ${p.glow}, 0 2px 8px -2px rgba(0,0,0,0.04)` }}
                >
                  {/* 左侧装饰条 */}
                  <div className="absolute left-0 top-[20%] bottom-[20%] w-[3px] rounded-r-full transition-all duration-500" style={{ backgroundColor: done ? p.main : `${p.main}30` }} />

                  {/* 图标 */}
                  <div className="w-[40px] h-[40px] rounded-[12px] flex items-center justify-center flex-shrink-0 transition-all duration-500" style={{ backgroundColor: done ? p.main : p.light, color: done ? "white" : p.main }}>
                    {done ? (
                      <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                    ) : (
                      <TaskIcon id={task.id} />
                    )}
                  </div>

                  {/* 文本 */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className={`text-[14px] font-bold leading-snug ${done ? "text-[#94A3B8]" : "text-[#1A1A2E]"}`}>
                        {task.title}
                      </h3>
                      {task.id === "name" && savedName && (
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: p.light, color: p.main }}>{savedName}</span>
                      )}
                    </div>
                    <p className={`text-[11px] font-medium leading-snug mt-0.5 ${done ? "text-[#CBD5E1]" : "text-[#8B8BA0]"}`}>{task.desc}</p>
                  </div>

                  {/* 右侧状态 */}
                  {done ? (
                    <div className="w-[28px] h-[28px] rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "#34D399" }}>
                      <svg className="w-[16px] h-[16px] text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                    </div>
                  ) : (
                    <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all" style={{ backgroundColor: p.light }}>
                      <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" style={{ color: p.main }} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                    </div>
                  )}
                </button>
              )
            })}

            {/* 温馨提示 */}
            <div className="flex-shrink-0 mt-0.5 bg-[#FFFBEB]/80 backdrop-blur-md rounded-[12px] px-3.5 py-2.5 border border-[#FEF3C7] flex items-start gap-2.5">
              <span className="text-[14px] leading-none mt-0.5">💡</span>
              <p className="text-[10px] text-[#92400E] font-medium leading-relaxed">
                完成所有准备事项后，「学前准备」将标记为完成状态。您可以随时返回此页面查看或修改。
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ===== 建立学习档案弹窗 ===== */}
      {showProfileModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/25 backdrop-blur-sm" onClick={() => setShowProfileModal(false)} />
          <div className="relative w-[85%] max-w-[400px] bg-white rounded-[24px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.25)] overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-[#7C3AED] to-[#A78BFA]" />
            <div className="px-7 pt-8 pb-6 flex flex-col items-center">
              <div className="w-[52px] h-[52px] rounded-[16px] bg-[#F5F3FF] flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-[#7C3AED]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6" /><path d="M16 13H8" /><path d="M16 17H8" /><path d="M10 9H8" />
                </svg>
              </div>
              <h3 className="text-[17px] font-black text-[#1A1A2E] mb-1.5">学习档案已建立</h3>
              <p className="text-[13px] text-[#8B8BA0] text-center leading-relaxed mb-6">
                我们已根据基础信息收集的内容建立了学习档案，是否需要重新填写？
              </p>
              <div className="flex gap-3 w-full">
                <button type="button" onClick={() => { markDone("profile"); setShowProfileModal(false) }} className="flex-1 h-[44px] rounded-[12px] bg-[#F1F5F9] text-[#475569] text-[13px] font-bold active:scale-[0.97] transition-all">
                  不用了
                </button>
                <button type="button" onClick={() => { setShowProfileModal(false) }} className="flex-1 h-[44px] rounded-[12px] bg-[#7C3AED] text-white text-[13px] font-bold shadow-[0_4px_12px_-3px_rgba(124,58,237,0.35)] active:scale-[0.97] transition-all">
                  重新填写
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===== 填写英文名弹窗 ===== */}
      {showNameModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/25 backdrop-blur-sm" onClick={() => setShowNameModal(false)} />
          <div className="relative w-[85%] max-w-[400px] bg-white rounded-[24px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.25)] overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-[#EC4899] to-[#F472B6]" />
            <div className="px-7 pt-8 pb-6 flex flex-col items-center">
              <div className="w-[52px] h-[52px] rounded-[16px] bg-[#FDF2F8] flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-[#EC4899]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
                </svg>
              </div>
              <h3 className="text-[17px] font-black text-[#1A1A2E] mb-1.5">填写英文名</h3>
              <p className="text-[13px] text-[#8B8BA0] text-center leading-relaxed mb-5">
                课堂上老师会用英文名称呼小朋友哦
              </p>
              <input
                type="text"
                value={englishName}
                onChange={(e) => setEnglishName(e.target.value)}
                placeholder="请输入英文名，如 Lucky"
                className="w-full h-[46px] rounded-[12px] border-2 border-[#E2E8F0] px-4 text-[14px] font-medium text-[#1A1A2E] placeholder-[#CBD5E1] focus:border-[#EC4899] focus:outline-none transition-colors mb-5"
                autoFocus
              />
              <div className="flex gap-3 w-full">
                <button type="button" onClick={() => setShowNameModal(false)} className="flex-1 h-[44px] rounded-[12px] bg-[#F1F5F9] text-[#475569] text-[13px] font-bold active:scale-[0.97] transition-all">
                  取消
                </button>
                <button
                  type="button"
                  disabled={!englishName.trim()}
                  onClick={() => { setSavedName(englishName.trim()); markDone("name"); setShowNameModal(false) }}
                  className="flex-1 h-[44px] rounded-[12px] bg-[#EC4899] text-white text-[13px] font-bold shadow-[0_4px_12px_-3px_rgba(236,72,153,0.35)] active:scale-[0.97] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  确认
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===== 设备检测弹窗 ===== */}
      {showDeviceModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/25 backdrop-blur-sm" onClick={() => { if (!deviceChecking) setShowDeviceModal(false) }} />
          <div className="relative w-[85%] max-w-[420px] bg-white rounded-[24px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.25)] overflow-hidden">
            <div className={`absolute top-0 left-0 right-0 h-[4px] ${deviceResult ? (deviceResult.pass ? "bg-gradient-to-r from-[#10B981] to-[#34D399]" : "bg-gradient-to-r from-[#EF4444] to-[#F87171]") : "bg-gradient-to-r from-[#7C3AED] to-[#A78BFA]"}`} />
            <div className="px-7 pt-8 pb-6 flex flex-col items-center">
              {deviceChecking ? (
                <>
                  <div className="relative w-[72px] h-[72px] mb-5">
                    <div className="absolute inset-0 rounded-full border-[4px] border-[#EDE9FE]" />
                    <div className="absolute inset-0 rounded-full border-[4px] border-transparent border-t-[#7C3AED] animate-spin" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg className="w-6 h-6 text-[#7C3AED]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>
                    </div>
                  </div>
                  <h3 className="text-[17px] font-black text-[#1A1A2E] mb-1.5">正在检测设备…</h3>
                  <p className="text-[13px] text-[#8B8BA0] mb-3">正在检查设备兼容性，请稍候</p>
                  <div className="w-full h-[3px] bg-[#EDE9FE] rounded-full overflow-hidden">
                    <div className="h-full bg-[#7C3AED] rounded-full animate-[shimmer_1.5s_ease-in-out_infinite]" style={{ width: "60%", animation: "pulse 1.5s ease-in-out infinite" }} />
                  </div>
                </>
              ) : deviceResult ? (
                <>
                  <div className={`w-[56px] h-[56px] rounded-[16px] flex items-center justify-center mb-4 ${deviceResult.pass ? "bg-[#D1FAE5]" : "bg-[#FEE2E2]"}`}>
                    {deviceResult.pass ? (
                      <svg className="w-7 h-7 text-[#10B981]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                    ) : (
                      <svg className="w-7 h-7 text-[#EF4444]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
                    )}
                  </div>
                  <h3 className={`text-[17px] font-black mb-3 ${deviceResult.pass ? "text-[#065F46]" : "text-[#991B1B]"}`}>
                    {deviceResult.pass ? "设备检测通过" : "设备检测未通过"}
                  </h3>

                  <div className="w-full bg-[#F8FAFC] rounded-[14px] px-5 py-4 mb-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] text-[#8B8BA0] font-medium">系统版本</span>
                      <span className="text-[13px] text-[#1A1A2E] font-bold">{deviceResult.os}</span>
                    </div>
                    <div className="h-[1px] bg-[#E2E8F0]" />
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] text-[#8B8BA0] font-medium">设备型号</span>
                      <span className="text-[13px] text-[#1A1A2E] font-bold">{deviceResult.model}</span>
                    </div>
                    <div className="h-[1px] bg-[#E2E8F0]" />
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] text-[#8B8BA0] font-medium">检测结果</span>
                      <span className={`text-[12px] font-bold px-2.5 py-0.5 rounded-full ${deviceResult.pass ? "bg-[#D1FAE5] text-[#065F46]" : "bg-[#FEE2E2] text-[#991B1B]"}`}>
                        {deviceResult.pass ? "通过" : "未通过"}
                      </span>
                    </div>
                  </div>

                  <div className={`w-full rounded-[14px] px-5 py-3.5 mb-5 ${deviceResult.pass ? "bg-[#ECFDF5] border border-[#D1FAE5]" : "bg-[#FEF2F2] border border-[#FECACA]"}`}>
                    <p className={`text-[12px] font-bold text-center leading-relaxed ${deviceResult.pass ? "text-[#065F46]" : "text-[#991B1B]"}`}>
                      {deviceResult.pass
                        ? "当前设备符合「Luna口语」学习使用要求"
                        : "为保证上课体验，建议更换设备"}
                    </p>
                    {!deviceResult.pass && (
                      <p className="text-[11px] text-[#DC2626]/70 text-center mt-1.5">建议使用 iPad / Mac / Windows 电脑访问</p>
                    )}
                  </div>

                  <div className="flex gap-3 w-full">
                    {!deviceResult.pass && (
                      <button
                        type="button"
                        onClick={() => { setDeviceChecking(true); setDeviceResult(null); setSimulateFail(false) }}
                        className="flex-1 h-[44px] rounded-[12px] bg-[#F1F5F9] text-[#475569] text-[13px] font-bold active:scale-[0.97] transition-all"
                      >
                        重新检测
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => { markDone("device"); setShowDeviceModal(false) }}
                      className={`flex-1 h-[44px] rounded-[12px] text-white text-[13px] font-bold active:scale-[0.97] transition-all ${deviceResult.pass ? "bg-[#10B981] shadow-[0_4px_12px_-3px_rgba(16,185,129,0.35)]" : "bg-[#7C3AED] shadow-[0_4px_12px_-3px_rgba(124,58,237,0.35)]"}`}
                    >
                      {deviceResult.pass ? "完成 ✓" : "我知道了"}
                    </button>
                  </div>

                  {/* 模拟切换（仅供演示） */}
                  <button
                    type="button"
                    onClick={() => { setSimulateFail(!simulateFail); setDeviceChecking(true); setDeviceResult(null) }}
                    className="mt-4 text-[11px] text-[#94A3B8] hover:text-[#7C3AED] transition-colors underline underline-offset-2"
                  >
                    {simulateFail ? "切换为：检测通过" : "切换为：检测失败"}（演示用）
                  </button>
                </>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </TabletLayout>
  )
}
