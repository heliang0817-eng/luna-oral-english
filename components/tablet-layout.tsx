"use client"

import { ReactNode } from "react"

interface TabletLayoutProps {
  children: ReactNode
  showHeader?: boolean
  headerTitle?: string
  onBack?: () => void
  showBackButton?: boolean
  className?: string
  noBg?: boolean
}

export function TabletLayout({ 
  children, 
  showHeader = false, 
  headerTitle,
  onBack,
  showBackButton = false,
  className = "",
  noBg = false
}: TabletLayoutProps) {
  return (
    <div className={`w-[1366px] h-[1024px] overflow-hidden relative mx-auto rounded-[40px] shadow-[0_32px_64px_-16px_rgba(91,78,207,0.25),0_8px_24px_-6px_rgba(0,0,0,0.15)] ring-4 ring-white/10 ${noBg ? "" : "bg-background"} ${className}`}>
      {showHeader && (
        <header className="h-20 bg-card/80 backdrop-blur-xl border-b border-border/50 flex items-center px-10 gap-6 z-40 relative shadow-sm">
          {showBackButton && onBack && (
            <button 
              type="button"
              aria-label="返回"
              onClick={onBack}
              className="w-12 h-12 rounded-[18px] bg-secondary/50 flex items-center justify-center hover:bg-secondary hover:scale-105 active:scale-95 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-sm border border-black/5"
            >
              <svg className="w-6 h-6 text-foreground" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
          {headerTitle && (
            <h1 className="text-xl font-bold text-foreground tracking-tight">{headerTitle}</h1>
          )}
          <div className="ml-auto flex items-center gap-3">
            <Logo size="md" />
          </div>
        </header>
      )}
      <main className={showHeader ? "h-[calc(100%-80px)] relative z-10" : "h-full relative z-10"}>
        {children}
      </main>
    </div>
  )
}

export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = {
    sm: "h-8",
    md: "h-10",
    lg: "h-14"
  }
  
  return (
    <div className={`flex items-center gap-3 ${sizes[size]}`}>
      <div className="w-[1.2em] h-[1.2em] min-w-[32px] min-h-[32px] rounded-[14px] bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-md border border-primary/20">
        <svg className="w-[60%] h-[60%] text-white drop-shadow-sm" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
        </svg>
      </div>
      <span className="font-extrabold text-foreground tracking-tight text-[1.1em]">Luna口语</span>
    </div>
  )
}

export function StepIndicator({ 
  steps, 
  currentStep 
}: { 
  steps: string[]
  currentStep: number 
}) {
  return (
    <div className="flex items-center gap-2">
      {steps.map((step, index) => (
        <div key={index} className="flex items-center gap-2">
          <div className={`
            w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors
            ${index < currentStep 
              ? "bg-primary text-primary-foreground" 
              : index === currentStep 
                ? "bg-primary text-primary-foreground" 
                : "bg-secondary text-muted-foreground"
            }
          `}>
            {index < currentStep ? (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              index + 1
            )}
          </div>
          <span className={`text-sm ${index === currentStep ? "text-foreground font-medium" : "text-muted-foreground"}`}>
            {step}
          </span>
          {index < steps.length - 1 && (
            <div className={`w-12 h-0.5 ${index < currentStep ? "bg-primary" : "bg-border"}`} />
          )}
        </div>
      ))}
    </div>
  )
}
