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
          <div className="flex gap-14 items-center max-w-5xl w-full">
            {/* 左侧说明 */}
            <div className="w-[45%] flex flex-col justify-center">
              <div className="w-20 h-20 rounded-[24px] bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center mb-8 shadow-[0_16px_32px_-8px_rgba(0,0,0,0.15)] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent pointer-events-none" />
                <svg className="w-10 h-10 text-white drop-shadow-sm relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h2 className="text-4xl font-black text-white mb-5 tracking-tight drop-shadow-sm">
                欢迎来到Luna口语
              </h2>
              <p className="text-white/90 text-lg leading-relaxed mb-10 font-medium">
                输入手机号即可登录，新用户将自动注册。开启孩子的英语口语学习之旅吧！
              </p>

              <div className="p-6 bg-white/10 backdrop-blur-md rounded-[24px] border border-white/20 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/10 to-transparent rounded-bl-[100px] pointer-events-none" />
                <div className="flex items-center gap-3 mb-3 relative z-10">
                  <div className="bg-[#A7F3D0]/20 p-2 rounded-xl text-[#A7F3D0] backdrop-blur-sm border border-[#A7F3D0]/30 shadow-sm">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <span className="font-bold text-white tracking-wide">安全验证登录</span>
                </div>
                <p className="text-sm text-white/80 font-medium relative z-10 leading-relaxed">
                  我们使用手机验证码进行身份验证，免去记忆密码的烦恼，全面保护您的账号与隐私安全。
                </p>
              </div>
            </div>

            {/* 右侧表单 */}
            <div className="flex-1">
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

                  {/* 第三方登录 */}
                  <div className="mt-10 pt-8 border-t border-[#E2E8F0]">
                    <p className="text-xs font-bold text-[#94A3B8] text-center mb-5 tracking-widest uppercase">其他登录方式</p>
                    <div className="flex justify-center">
                      <button type="button" className="w-[56px] h-[56px] rounded-full bg-[#00C300] flex items-center justify-center hover:-translate-y-1 hover:shadow-[0_12px_24px_-8px_rgba(0,195,0,0.5)] transition-all duration-300 shadow-md">
                        <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 01.213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.32.32 0 00.165-.054l1.9-1.106a.92.92 0 01.443-.127.87.87 0 01.247.036c.84.234 1.75.362 2.698.362.147 0 .292-.005.437-.012-.109-.39-.167-.798-.167-1.22 0-3.51 3.549-6.352 7.923-6.352.145 0 .288.004.431.011C16.498 5.155 12.883 2.188 8.691 2.188zM5.785 7.22a1.11 1.11 0 011.11 1.11 1.11 1.11 0 01-1.11 1.11 1.11 1.11 0 01-1.11-1.11 1.11 1.11 0 011.11-1.11zm5.813 0a1.11 1.11 0 011.11 1.11 1.11 1.11 0 01-1.11 1.11 1.11 1.11 0 01-1.11-1.11 1.11 1.11 0 011.11-1.11zm3.715 2.84c-3.882 0-7.03 2.561-7.03 5.72 0 3.16 3.148 5.72 7.03 5.72.792 0 1.554-.1 2.262-.298a.72.72 0 01.206-.03.78.78 0 01.371.107l1.444.853a.27.27 0 00.137.046.24.24 0 00.241-.246c0-.06-.024-.119-.04-.178l-.294-1.116a.5.5 0 01.177-.557c1.527-1.124 2.526-2.79 2.526-4.641 0-3.159-3.148-5.72-7.03-5.72zm-2.21 3.267a.93.93 0 01.93.93.93.93 0 01-.93.93.93.93 0 01-.93-.93.93.93 0 01.93-.93zm4.42 0a.93.93 0 01.93.93.93.93 0 01-.93.93.93.93 0 01-.93-.93.93.93 0 01.93-.93z" />
                        </svg>
                      </button>
                    </div>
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
