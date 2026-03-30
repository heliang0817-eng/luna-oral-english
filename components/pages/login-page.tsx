"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { TabletLayout } from "@/components/tablet-layout"
import { WhimsicalBackground } from "@/components/whimsical-background"

interface LoginPageProps {
  onBack: () => void
  onSuccess: () => void
}

export function LoginPage({ onBack, onSuccess }: LoginPageProps) {
  const [phone, setPhone] = useState("")
  const [code, setCode] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const [agreed, setAgreed] = useState(true)

  const handleSendCode = () => {
    if (phone.length !== 11) return
    setCountdown(60)
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const handleSubmit = () => {
    if (phone.length !== 11 || code.length !== 6 || !agreed) return
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      onSuccess()
    }, 1500)
  }

  return (
    <TabletLayout noBg>
      <div className="absolute inset-0 bg-main-gradient overflow-hidden" />
      <WhimsicalBackground />

      <div className="relative z-10 h-full flex flex-col font-sans">
        {/* 顶部导航 */}
        <header className="flex items-center justify-between px-10 py-8">
          <button
            type="button"
            aria-label="返回"
            onClick={onBack}
            className="w-[48px] h-[48px] rounded-[18px] bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 active:scale-95 shadow-[0_8px_16px_-6px_rgba(0,0,0,0.1)]"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-2xl font-extrabold text-white tracking-tight drop-shadow-sm">登录 / 注册</h1>
          <div className="w-[48px]" />
        </header>

        <div className="flex-1 flex items-center justify-center px-10 pb-10">
          <div className="w-full max-w-[480px]">
              <div className="bg-white/95 backdrop-blur-2xl rounded-[40px] p-10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)] border border-white relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-transparent pointer-events-none" />

                <div className="relative z-10">
                  {/* 标题 */}
                  <div className="mb-9">
                    <h3 className="text-[22px] font-black text-[#0F172A] mb-1.5">手机号登录</h3>
                    <p className="text-[13px] text-[#94A3B8] font-medium">未注册的手机号将自动创建新账号</p>
                  </div>

                  {/* 表单 */}
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-bold text-[#1E293B] mb-2.5">手机号码</label>
                      <Input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 11))}
                        placeholder="请输入手机号码"
                        className="h-[60px] text-lg rounded-2xl border-[2px] border-[#E2E8F0] focus:border-[#6B7BFF] focus:ring-4 focus:ring-[#6B7BFF]/20 bg-[#F8FAFC] text-[#0F172A] font-semibold transition-all duration-300 placeholder:text-[#CBD5E1] placeholder:font-normal"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-[#1E293B] mb-2.5">验证码</label>
                      <div className="flex gap-4">
                        <Input
                          type="text"
                          value={code}
                          onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                          placeholder="6位验证码"
                          className="h-[60px] text-lg rounded-2xl flex-1 border-[2px] border-[#E2E8F0] focus:border-[#6B7BFF] focus:ring-4 focus:ring-[#6B7BFF]/20 bg-[#F8FAFC] text-[#0F172A] font-bold tracking-widest transition-all duration-300 placeholder:text-[#CBD5E1] placeholder:font-normal placeholder:tracking-normal"
                        />
                        <button
                          type="button"
                          onClick={handleSendCode}
                          disabled={phone.length !== 11 || countdown > 0}
                          className="h-[60px] px-6 rounded-2xl border-[2px] border-[#6B7BFF] text-[#6B7BFF] font-bold whitespace-nowrap hover:bg-[#6B7BFF]/10 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:border-[#CBD5E1] disabled:text-[#94A3B8] transition-all duration-300"
                        >
                          {countdown > 0 ? `${countdown}s 后重试` : "获取验证码"}
                        </button>
                      </div>
                    </div>

                    {/* 用户协议 */}
                    <div className="flex items-start gap-3 pt-1">
                      <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        aria-label="同意用户协议和隐私政策"
                        className="mt-0.5 w-5 h-5 rounded border-[#CBD5E1] text-[#6B7BFF] focus:ring-[#6B7BFF] transition-colors cursor-pointer"
                      />
                      <p className="text-sm text-[#64748B] font-medium leading-relaxed">
                        我已阅读并同意
                        <button type="button" className="text-[#6B7BFF] font-bold hover:underline mx-1 transition-colors">用户协议</button>
                        和
                        <button type="button" className="text-[#6B7BFF] font-bold hover:underline mx-1 transition-colors">隐私政策</button>
                      </p>
                    </div>

                    <div className="pt-3">
                      <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={phone.length !== 11 || code.length !== 6 || isLoading || !agreed}
                        className="w-full h-[64px] text-[17px] font-black tracking-wide rounded-[20px] bg-gradient-to-r from-[#FF7A45] to-[#FF5722] text-white shadow-[0_8px_24px_-8px_rgba(255,87,34,0.6)] hover:shadow-[0_16px_32px_-8px_rgba(255,87,34,0.7)] hover:-translate-y-1 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
                      >
                        {isLoading ? (
                          <span className="flex items-center justify-center gap-3">
                            <svg className="animate-spin h-6 w-6 text-white" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            登录中...
                          </span>
                        ) : "登录 / 注册"}
                      </button>
                    </div>
                  </div>


                </div>
              </div>
          </div>
        </div>

        {/* 底部 Logo */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2.5 opacity-90 backdrop-blur-md bg-white/10 px-5 py-2 rounded-full border border-white/20 shadow-sm">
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
    </TabletLayout>
  )
}
