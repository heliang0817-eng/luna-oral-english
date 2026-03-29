"use client"

import { useState } from "react"
import { TabletLayout } from "@/components/tablet-layout"

interface AddAdvisorPageProps {
  onBack: () => void
  onComplete: () => void
}

const advisorInfo = {
  name: "Lisa 老师",
  wechatId: "Luna_Lisa_2026",
  title: "Luna口语 · 专属学习顾问",
  intro: "5年少儿英语教学经验，擅长口语启蒙与兴趣培养",
}

export function AddAdvisorPage({ onBack, onComplete }: AddAdvisorPageProps) {
  const [showWechatView, setShowWechatView] = useState(false)

  if (showWechatView) {
    return (
      <TabletLayout noBg>
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #EDEDED 0%, #E8E8E8 100%)" }} />

        <div className="relative z-10 h-full flex flex-col font-sans">
          {/* 微信风格顶部栏 */}
          <header className="flex items-center px-5 h-[56px] flex-shrink-0" style={{ background: "#EDEDED" }}>
            <button
              type="button"
              onClick={() => setShowWechatView(false)}
              className="w-8 h-8 flex items-center justify-center"
            >
              <svg className="w-5 h-5 text-[#000]" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <span className="flex-1 text-center text-[16px] font-semibold text-[#000] -ml-8">学习顾问</span>
          </header>

          {/* 微信风格主体 */}
          <div className="flex-1 flex items-center justify-center px-8" style={{ background: "#EDEDED" }}>
            <div className="w-full max-w-[380px] bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] overflow-hidden">
              {/* 顾问信息头部 */}
              <div className="px-6 pt-7 pb-5 flex items-center gap-4">
                <div className="w-[56px] h-[56px] rounded-[10px] overflow-hidden flex-shrink-0 shadow-sm">
                  <svg viewBox="0 0 56 56" className="w-full h-full">
                    <rect width="56" height="56" rx="10" fill="#E8D5F5" />
                    <circle cx="28" cy="20" r="10" fill="#A78BFA" />
                    <ellipse cx="28" cy="44" rx="16" ry="12" fill="#A78BFA" />
                    <circle cx="28" cy="20" r="7" fill="#DDD6FE" />
                    <circle cx="25" cy="18" r="1.5" fill="#4C1D95" />
                    <circle cx="31" cy="18" r="1.5" fill="#4C1D95" />
                    <path d="M25.5 23 Q28 25.5 30.5 23" stroke="#4C1D95" strokeWidth="1.2" fill="none" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-[17px] font-bold text-[#000] mb-0.5">{advisorInfo.name}</h3>
                  <p className="text-[13px] text-[#888] truncate">微信号：{advisorInfo.wechatId}</p>
                </div>
              </div>

              <div className="h-[1px] bg-[#F0F0F0] mx-5" />

              {/* 二维码区域 */}
              <div className="px-6 py-7 flex flex-col items-center">
                <div className="w-[200px] h-[200px] bg-white border border-[#E5E5E5] rounded-[8px] p-3 mb-5">
                  <svg viewBox="0 0 200 200" className="w-full h-full">
                    <rect width="200" height="200" fill="white" />
                    {/* QR code pattern */}
                    <rect x="20" y="20" width="50" height="50" rx="4" fill="#000" />
                    <rect x="26" y="26" width="38" height="38" rx="2" fill="white" />
                    <rect x="32" y="32" width="26" height="26" rx="2" fill="#000" />
                    <rect x="130" y="20" width="50" height="50" rx="4" fill="#000" />
                    <rect x="136" y="26" width="38" height="38" rx="2" fill="white" />
                    <rect x="142" y="32" width="26" height="26" rx="2" fill="#000" />
                    <rect x="20" y="130" width="50" height="50" rx="4" fill="#000" />
                    <rect x="26" y="136" width="38" height="38" rx="2" fill="white" />
                    <rect x="32" y="142" width="26" height="26" rx="2" fill="#000" />
                    {/* data blocks */}
                    <rect x="80" y="20" width="12" height="12" rx="1" fill="#000" />
                    <rect x="96" y="20" width="8" height="8" rx="1" fill="#000" />
                    <rect x="112" y="24" width="10" height="10" rx="1" fill="#000" />
                    <rect x="80" y="40" width="8" height="8" rx="1" fill="#000" />
                    <rect x="96" y="36" width="12" height="12" rx="1" fill="#000" />
                    <rect x="112" y="44" width="8" height="8" rx="1" fill="#000" />
                    <rect x="80" y="56" width="10" height="10" rx="1" fill="#000" />
                    <rect x="20" y="80" width="10" height="10" rx="1" fill="#000" />
                    <rect x="36" y="84" width="8" height="8" rx="1" fill="#000" />
                    <rect x="52" y="80" width="12" height="12" rx="1" fill="#000" />
                    <rect x="72" y="76" width="8" height="8" rx="1" fill="#000" />
                    <rect x="88" y="80" width="10" height="10" rx="1" fill="#000" />
                    <rect x="108" y="76" width="8" height="8" rx="1" fill="#000" />
                    <rect x="124" y="84" width="12" height="12" rx="1" fill="#000" />
                    <rect x="144" y="80" width="8" height="8" rx="1" fill="#000" />
                    <rect x="164" y="76" width="10" height="10" rx="1" fill="#000" />
                    <rect x="20" y="100" width="8" height="8" rx="1" fill="#000" />
                    <rect x="36" y="104" width="12" height="12" rx="1" fill="#000" />
                    <rect x="56" y="100" width="8" height="8" rx="1" fill="#000" />
                    <rect x="72" y="96" width="10" height="10" rx="1" fill="#000" />
                    <rect x="88" y="100" width="12" height="12" rx="1" fill="#000" />
                    <rect x="108" y="96" width="8" height="8" rx="1" fill="#000" />
                    <rect x="128" y="104" width="10" height="10" rx="1" fill="#000" />
                    <rect x="148" y="100" width="8" height="8" rx="1" fill="#000" />
                    <rect x="164" y="96" width="12" height="12" rx="1" fill="#000" />
                    <rect x="80" y="120" width="8" height="8" rx="1" fill="#000" />
                    <rect x="96" y="124" width="10" height="10" rx="1" fill="#000" />
                    <rect x="116" y="120" width="12" height="12" rx="1" fill="#000" />
                    <rect x="136" y="128" width="8" height="8" rx="1" fill="#000" />
                    <rect x="152" y="120" width="10" height="10" rx="1" fill="#000" />
                    <rect x="80" y="140" width="12" height="12" rx="1" fill="#000" />
                    <rect x="100" y="144" width="8" height="8" rx="1" fill="#000" />
                    <rect x="116" y="140" width="10" height="10" rx="1" fill="#000" />
                    <rect x="136" y="148" width="12" height="12" rx="1" fill="#000" />
                    <rect x="156" y="140" width="8" height="8" rx="1" fill="#000" />
                    <rect x="80" y="160" width="10" height="10" rx="1" fill="#000" />
                    <rect x="100" y="164" width="8" height="8" rx="1" fill="#000" />
                    <rect x="120" y="160" width="12" height="12" rx="1" fill="#000" />
                    <rect x="140" y="168" width="8" height="8" rx="1" fill="#000" />
                    <rect x="156" y="160" width="10" height="10" rx="1" fill="#000" />
                    <rect x="172" y="164" width="8" height="8" rx="1" fill="#000" />
                    {/* center logo */}
                    <rect x="80" y="80" width="40" height="40" rx="6" fill="white" stroke="#E5E5E5" strokeWidth="1" />
                    <circle cx="100" cy="100" r="14" fill="#7C3AED" />
                    <text x="100" y="105" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">L</text>
                  </svg>
                </div>
                <p className="text-[14px] text-[#666] text-center leading-relaxed mb-1">
                  请长按识别二维码添加我为好友
                </p>
                <p className="text-[13px] text-[#999] text-center leading-relaxed">
                  我会在24小时内通过您的好友申请
                </p>
              </div>
            </div>
          </div>

          {/* 底部操作 */}
          <div className="flex-shrink-0 px-8 pb-6 pt-3" style={{ background: "#EDEDED" }}>
            <button
              type="button"
              onClick={onComplete}
              className="w-full max-w-[380px] mx-auto block h-[48px] rounded-[8px] bg-[#07C160] text-white text-[16px] font-semibold active:opacity-80 transition-opacity"
            >
              我已添加顾问
            </button>
          </div>
        </div>
      </TabletLayout>
    )
  }

  return (
    <TabletLayout noBg>
      <div className="absolute inset-0 overflow-hidden" style={{ background: "linear-gradient(160deg, #B8B0E6 0%, #C5BEF0 25%, #D0C9F5 50%, #CBBEF2 75%, #D5CFF8 100%)" }} />

      <div className="relative z-10 h-full flex flex-col font-sans">
        {/* 顶部 */}
        <header className="flex items-center gap-4 px-8 pt-7 pb-4 flex-shrink-0">
          <button
            type="button"
            aria-label="返回"
            onClick={onBack}
            className="w-[44px] h-[44px] rounded-full bg-white/20 backdrop-blur-md border border-white/25 flex items-center justify-center hover:bg-white/30 transition-all duration-300 active:scale-95 shadow-sm"
          >
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-[20px] font-black text-white tracking-tight">添加学习顾问</h1>
        </header>

        {/* 主体 */}
        <div className="flex-1 flex items-center justify-center px-8 pb-8">
          <div className="w-full max-w-[440px]">
            <div className="bg-white/95 backdrop-blur-2xl rounded-[32px] px-8 pt-10 pb-8 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.15)] border border-white relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-transparent pointer-events-none" />

              <div className="relative z-10 flex flex-col items-center">
                {/* 顾问头像 */}
                <div className="w-[88px] h-[88px] rounded-full overflow-hidden border-[3px] border-[#7C3AED]/20 shadow-[0_8px_24px_-6px_rgba(124,58,237,0.25)] mb-4">
                  <svg viewBox="0 0 88 88" className="w-full h-full">
                    <circle cx="44" cy="44" r="44" fill="#EDE9FE" />
                    <circle cx="44" cy="32" r="14" fill="#A78BFA" />
                    <ellipse cx="44" cy="68" rx="22" ry="16" fill="#A78BFA" />
                    <circle cx="44" cy="32" r="10" fill="#DDD6FE" />
                    <circle cx="40" cy="30" r="2" fill="#4C1D95" />
                    <circle cx="48" cy="30" r="2" fill="#4C1D95" />
                    <path d="M40 36 Q44 39 48 36" stroke="#4C1D95" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                  </svg>
                </div>

                {/* 名字和职称 */}
                <h2 className="text-[22px] font-black text-[#1A1A2E] mb-1">{advisorInfo.name}</h2>
                <p className="text-[13px] font-medium text-[#7C3AED] mb-1">{advisorInfo.title}</p>
                <p className="text-[12px] text-[#8B8BA0] mb-6 text-center leading-relaxed px-4">{advisorInfo.intro}</p>

                {/* 微信号 */}
                <div className="w-full bg-[#F8F7FF] rounded-[16px] px-5 py-3.5 flex items-center gap-3 mb-6 border border-[#EDE9FE]">
                  <svg className="w-5 h-5 text-[#07C160] flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 01.213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 00.167-.054l1.903-1.114a.864.864 0 01.717-.098 10.16 10.16 0 002.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 01-1.162 1.178A1.17 1.17 0 014.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 01-1.162 1.178 1.17 1.17 0 01-1.162-1.178c0-.651.52-1.18 1.162-1.18zm3.156 4.156c-1.461-.109-2.953.332-4.155 1.33-1.326 1.1-2.094 2.806-1.694 4.986a.514.514 0 01.008.073c0 1.957.792 3.72 2.056 4.972.102.136.09.347-.025.465l-.335 1.281c-.013.046-.03.093-.03.143 0 .111.09.2.197.2a.224.224 0 00.114-.037l1.3-.759a.587.587 0 01.49-.067 6.93 6.93 0 001.939.276c3.206 0 5.808-2.248 5.808-5.02 0-2.712-2.498-4.932-5.673-5.843zm-1.712 2.97c.44 0 .796.362.796.81a.803.803 0 01-.796.808.803.803 0 01-.796-.809c0-.447.357-.809.796-.809zm3.991 0c.44 0 .796.362.796.81a.803.803 0 01-.796.808.803.803 0 01-.796-.809c0-.447.357-.809.796-.809z" />
                  </svg>
                  <div className="flex-1">
                    <p className="text-[11px] text-[#8B8BA0] font-medium mb-0.5">微信号</p>
                    <p className="text-[15px] font-bold text-[#1A1A2E]">{advisorInfo.wechatId}</p>
                  </div>
                </div>

                {/* 二维码 */}
                <div className="w-[180px] h-[180px] bg-white rounded-[16px] border border-[#EDE9FE] p-3 mb-6 shadow-sm">
                  <svg viewBox="0 0 200 200" className="w-full h-full">
                    <rect width="200" height="200" fill="white" />
                    <rect x="20" y="20" width="50" height="50" rx="4" fill="#000" />
                    <rect x="26" y="26" width="38" height="38" rx="2" fill="white" />
                    <rect x="32" y="32" width="26" height="26" rx="2" fill="#000" />
                    <rect x="130" y="20" width="50" height="50" rx="4" fill="#000" />
                    <rect x="136" y="26" width="38" height="38" rx="2" fill="white" />
                    <rect x="142" y="32" width="26" height="26" rx="2" fill="#000" />
                    <rect x="20" y="130" width="50" height="50" rx="4" fill="#000" />
                    <rect x="26" y="136" width="38" height="38" rx="2" fill="white" />
                    <rect x="32" y="142" width="26" height="26" rx="2" fill="#000" />
                    <rect x="80" y="20" width="12" height="12" rx="1" fill="#000" />
                    <rect x="96" y="20" width="8" height="8" rx="1" fill="#000" />
                    <rect x="112" y="24" width="10" height="10" rx="1" fill="#000" />
                    <rect x="80" y="40" width="8" height="8" rx="1" fill="#000" />
                    <rect x="96" y="36" width="12" height="12" rx="1" fill="#000" />
                    <rect x="80" y="56" width="10" height="10" rx="1" fill="#000" />
                    <rect x="20" y="80" width="10" height="10" rx="1" fill="#000" />
                    <rect x="36" y="84" width="8" height="8" rx="1" fill="#000" />
                    <rect x="52" y="80" width="12" height="12" rx="1" fill="#000" />
                    <rect x="144" y="80" width="8" height="8" rx="1" fill="#000" />
                    <rect x="164" y="76" width="10" height="10" rx="1" fill="#000" />
                    <rect x="80" y="120" width="8" height="8" rx="1" fill="#000" />
                    <rect x="96" y="124" width="10" height="10" rx="1" fill="#000" />
                    <rect x="116" y="120" width="12" height="12" rx="1" fill="#000" />
                    <rect x="136" y="128" width="8" height="8" rx="1" fill="#000" />
                    <rect x="80" y="140" width="12" height="12" rx="1" fill="#000" />
                    <rect x="100" y="144" width="8" height="8" rx="1" fill="#000" />
                    <rect x="136" y="148" width="12" height="12" rx="1" fill="#000" />
                    <rect x="80" y="160" width="10" height="10" rx="1" fill="#000" />
                    <rect x="120" y="160" width="12" height="12" rx="1" fill="#000" />
                    <rect x="156" y="160" width="10" height="10" rx="1" fill="#000" />
                    <rect x="172" y="164" width="8" height="8" rx="1" fill="#000" />
                    <rect x="80" y="80" width="40" height="40" rx="6" fill="white" stroke="#E5E5E5" strokeWidth="1" />
                    <circle cx="100" cy="100" r="14" fill="#7C3AED" />
                    <text x="100" y="105" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">L</text>
                  </svg>
                </div>

                {/* 添加按钮 */}
                <button
                  type="button"
                  onClick={() => setShowWechatView(true)}
                  className="w-full h-[52px] rounded-[16px] bg-[#07C160] text-white text-[16px] font-bold flex items-center justify-center gap-2.5 shadow-[0_8px_24px_-6px_rgba(7,193,96,0.4)] hover:shadow-[0_12px_32px_-6px_rgba(7,193,96,0.5)] active:scale-[0.98] transition-all duration-300"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 01.213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 00.167-.054l1.903-1.114a.864.864 0 01.717-.098 10.16 10.16 0 002.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 01-1.162 1.178A1.17 1.17 0 014.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 01-1.162 1.178 1.17 1.17 0 01-1.162-1.178c0-.651.52-1.18 1.162-1.18zm3.156 4.156c-1.461-.109-2.953.332-4.155 1.33-1.326 1.1-2.094 2.806-1.694 4.986a.514.514 0 01.008.073c0 1.957.792 3.72 2.056 4.972.102.136.09.347-.025.465l-.335 1.281c-.013.046-.03.093-.03.143 0 .111.09.2.197.2a.224.224 0 00.114-.037l1.3-.759a.587.587 0 01.49-.067 6.93 6.93 0 001.939.276c3.206 0 5.808-2.248 5.808-5.02 0-2.712-2.498-4.932-5.673-5.843zm-1.712 2.97c.44 0 .796.362.796.81a.803.803 0 01-.796.808.803.803 0 01-.796-.809c0-.447.357-.809.796-.809zm3.991 0c.44 0 .796.362.796.81a.803.803 0 01-.796.808.803.803 0 01-.796-.809c0-.447.357-.809.796-.809z" />
                  </svg>
                  点击添加学习顾问
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </TabletLayout>
  )
}
