"use client"

import { useEffect, useState } from "react"
import { TabletLayout } from "@/components/tablet-layout"

interface SplashPageProps {
  onFinish: () => void
}

export function SplashPage({ onFinish }: SplashPageProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const duration = 2400
    const interval = 40
    const step = 100 / (duration / interval)
    const timer = setInterval(() => {
      setProgress(prev => {
        const next = prev + step + Math.random() * 1.5
        if (next >= 100) {
          clearInterval(timer)
          setTimeout(onFinish, 300)
          return 100
        }
        return next
      })
    }, interval)
    return () => clearInterval(timer)
  }, [onFinish])

  return (
    <TabletLayout noBg>
      <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, #7C3AED 0%, #6D28D9 30%, #5B21B6 60%, #4C1D95 100%)" }} />

      {/* 装饰光斑 */}
      <div className="absolute top-[15%] left-[10%] w-[300px] h-[300px] rounded-full opacity-20 pointer-events-none" style={{ background: "radial-gradient(circle, #A78BFA 0%, transparent 70%)" }} />
      <div className="absolute bottom-[10%] right-[5%] w-[250px] h-[250px] rounded-full opacity-15 pointer-events-none" style={{ background: "radial-gradient(circle, #C4B5FD 0%, transparent 70%)" }} />

      <div className="relative z-10 h-full flex flex-col items-center justify-center font-sans px-10">
        {/* Logo */}
        <div className="w-[100px] h-[100px] rounded-[28px] bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-8 shadow-[0_16px_40px_-10px_rgba(0,0,0,0.3)]">
          <svg viewBox="0 0 64 64" className="w-[56px] h-[56px]">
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

        {/* 品牌名 */}
        <h1 className="text-[36px] font-black text-white tracking-tight mb-2 drop-shadow-md">Luna口语</h1>
        <p className="text-[15px] text-white/70 font-medium mb-12">让孩子爱上开口说英语</p>

        {/* 进度条 */}
        <div className="w-[240px]">
          <div className="w-full h-[5px] bg-white/15 rounded-full overflow-hidden mb-3">
            <div
              className="h-full bg-white rounded-full transition-all duration-100 ease-linear"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
          <p className="text-[12px] text-white/50 font-medium text-center">
            {progress < 100 ? "正在加载…" : "加载完成"}
          </p>
        </div>
      </div>
    </TabletLayout>
  )
}
