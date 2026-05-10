"use client"

import { useMemo, useState } from "react"
import { TabletLayout } from "@/components/tablet-layout"

interface TrialClaimSuccessPageProps {
  onBack: () => void
  onClose: () => void
  onAddAdvisor: () => void
}

export function TrialClaimSuccessPage({ onBack, onClose, onAddAdvisor }: TrialClaimSuccessPageProps) {
  const [flowStage, setFlowStage] = useState<1 | 2 | 3>(1)

  const stepItems = useMemo(() => {
    if (flowStage === 1) {
      return [
        { id: 1, label: "领取体验包", done: true, active: false },
        { id: 2, label: "添加学习顾问", done: false, active: true },
        { id: 3, label: "开始体验", done: false, active: false },
      ]
    }

    return [
      { id: 1, label: "领取体验包", done: true, active: false },
      { id: 2, label: "添加学习顾问", done: true, active: false },
      { id: 3, label: "开始体验", done: false, active: true },
    ]
  }, [flowStage])

  const headerTitle =
    flowStage === 1 ? "仅剩最后一步即可完成" : "欢迎来到Luna口语"

  return (
    <TabletLayout noBg>
      <div className="absolute inset-0 bg-[#ECEFF4]" />

      <div className="relative z-10 h-full px-10 pt-7 pb-8" style={{ fontFamily: "'Nunito', 'SF Pro Rounded', system-ui, sans-serif" }}>
        <header className="h-[68px] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="返回"
              onClick={onBack}
              className="w-9 h-9 rounded-full border border-[#D1D5DB] bg-white/90 flex items-center justify-center"
            >
              <svg className="w-4 h-4 text-[#374151]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="关闭"
              onClick={onClose}
              className="w-9 h-9 rounded-full border border-[#D1D5DB] bg-white/90 flex items-center justify-center"
            >
              <svg className="w-4 h-4 text-[#374151]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <h1 className="text-[34px] font-black text-[#111827] tracking-tight">{headerTitle}</h1>
          <div className="w-[84px]" />
        </header>

        {/* 顶部步骤条 */}
        <section className="mt-5 px-6">
          <div className="grid grid-cols-3 items-center relative">
            <div className="absolute left-[14%] right-[14%] top-[15px] h-[4px] bg-[#D1D5DB] rounded-full" />
            <div
              className={`absolute left-[14%] top-[15px] h-[4px] bg-[#67C23A] rounded-full ${
                flowStage === 1 ? "right-[48%]" : "right-[14%]"
              }`}
            />
            {stepItems.map((item) => (
              <div key={item.id} className="relative z-10 flex flex-col items-center">
                <div
                  className={`w-[32px] h-[32px] rounded-full border-[3px] flex items-center justify-center ${
                    item.done
                      ? "bg-[#67C23A] border-[#67C23A]"
                      : item.active
                        ? "bg-white border-[#67C23A]"
                        : "bg-white border-[#D1D5DB]"
                  }`}
                >
                  {item.done ? (
                    <svg className="w-[17px] h-[17px] text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <span className={`text-[13px] font-black ${item.active ? "text-[#67C23A]" : "text-[#9CA3AF]"}`}>{item.id}</span>
                  )}
                </div>
                <span className="mt-2 text-[14px] font-bold text-[#6B7280]">{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        {flowStage === 1 && (
          <section className="mt-8 mx-auto w-full max-w-[760px] rounded-[32px] bg-white border border-white/70 shadow-[0_20px_48px_-22px_rgba(0,0,0,0.35)] px-8 py-8 text-center">
            <div className="mx-auto w-[94px] h-[94px] rounded-full bg-[#EAF8EC] border border-[#D1F0D7] flex items-center justify-center shadow-[0_8px_20px_-8px_rgba(34,197,94,0.35)]">
              <svg className="w-[44px] h-[44px] text-[#22C55E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>

            <h2 className="mt-4 text-[48px] leading-none font-black text-[#374151]">体验包领取成功</h2>

            <div className="mt-6 rounded-[20px] border border-[#E5E7EB] bg-[#FAFAFA] px-5 py-4">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: "💡", text: "答疑解惑" },
                  { icon: "✅", text: "个性化服务" },
                ].map((item) => (
                  <div key={item.text} className="flex flex-col items-center">
                    <span className="text-[24px]">{item.icon}</span>
                    <span className="mt-1 text-[14px] font-bold text-[#6B7280]">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-[20px] border border-[#E5E7EB] bg-[#FFFFFF] px-5 py-4">
              <p className="text-[15px] font-black text-[#374151]">专属学习顾问：XX老师</p>
              <div className="mt-3 flex items-center justify-center">
                <div className="w-[138px] h-[138px] rounded-[12px] border border-[#D1D5DB] bg-white p-2 shadow-[0_6px_14px_-8px_rgba(0,0,0,0.35)]">
                  <svg viewBox="0 0 120 120" className="w-full h-full">
                    <rect width="120" height="120" fill="#fff" />
                    <rect x="6" y="6" width="30" height="30" fill="#000" />
                    <rect x="10" y="10" width="22" height="22" fill="#fff" />
                    <rect x="14" y="14" width="14" height="14" fill="#000" />
                    <rect x="84" y="6" width="30" height="30" fill="#000" />
                    <rect x="88" y="10" width="22" height="22" fill="#fff" />
                    <rect x="92" y="14" width="14" height="14" fill="#000" />
                    <rect x="6" y="84" width="30" height="30" fill="#000" />
                    <rect x="10" y="88" width="22" height="22" fill="#fff" />
                    <rect x="14" y="92" width="14" height="14" fill="#000" />
                    <rect x="48" y="44" width="8" height="8" fill="#000" />
                    <rect x="60" y="44" width="8" height="8" fill="#000" />
                    <rect x="72" y="44" width="8" height="8" fill="#000" />
                    <rect x="44" y="56" width="8" height="8" fill="#000" />
                    <rect x="56" y="56" width="8" height="8" fill="#000" />
                    <rect x="68" y="56" width="8" height="8" fill="#000" />
                    <rect x="80" y="56" width="8" height="8" fill="#000" />
                    <rect x="44" y="68" width="8" height="8" fill="#000" />
                    <rect x="56" y="68" width="8" height="8" fill="#000" />
                    <rect x="72" y="68" width="8" height="8" fill="#000" />
                    <rect x="84" y="68" width="8" height="8" fill="#000" />
                    <rect x="44" y="80" width="8" height="8" fill="#000" />
                    <rect x="68" y="80" width="8" height="8" fill="#000" />
                    <rect x="80" y="80" width="8" height="8" fill="#000" />
                    <rect x="92" y="80" width="8" height="8" fill="#000" />
                    <rect x="52" y="92" width="8" height="8" fill="#000" />
                    <rect x="64" y="92" width="8" height="8" fill="#000" />
                    <rect x="76" y="92" width="8" height="8" fill="#000" />
                  </svg>
                </div>
              </div>
              <p className="mt-2 text-[12px] font-semibold text-[#6B7280]">扫码添加 XX老师，领取专属学习支持</p>
            </div>

            <p className="mt-6 text-[26px] font-semibold text-[#6B7280]">进入微信添加课程顾问，完成最后一步开始体验</p>

            <button
              type="button"
              onClick={() => setFlowStage(2)}
              className="mt-6 w-full h-[74px] rounded-full bg-[#FDE047] text-[#111827] text-[36px] font-black shadow-[0_12px_24px_-12px_rgba(250,204,21,0.65)] hover:brightness-105 active:scale-[0.99] transition-all"
            >
              进入微信添加学习顾问
            </button>
          </section>
        )}

        {flowStage === 2 && (
          <section className="mt-8 mx-auto w-full max-w-[760px] rounded-[32px] bg-white border border-white/70 shadow-[0_20px_48px_-22px_rgba(0,0,0,0.35)] px-8 py-8 text-center">
            <div className="mx-auto w-[96px] h-[96px] rounded-full bg-[#FFF9DB] border border-[#FDE68A] flex items-center justify-center text-[52px]">
              🐤
            </div>
            <h2 className="mt-6 text-[50px] leading-none font-black text-[#374151]">快去看看学习计划安排吧！</h2>
            <button
              type="button"
              onClick={() => setFlowStage(3)}
              className="mt-8 w-full h-[74px] rounded-full bg-[#FDE047] text-[#111827] text-[36px] font-black shadow-[0_12px_24px_-12px_rgba(250,204,21,0.65)] hover:brightness-105 active:scale-[0.99] transition-all"
            >
              去看看
            </button>
          </section>
        )}

        {flowStage === 3 && (
          <section className="mt-8 mx-auto w-full max-w-[760px] rounded-[32px] bg-white border border-white/70 shadow-[0_20px_48px_-22px_rgba(0,0,0,0.35)] px-8 py-8 text-center">
            <h2 className="text-[48px] leading-[1.2] font-black text-[#374151]">
              在应用商店下载「叫叫」APP
              <br />
              进行学习
            </h2>
            <div className="mt-6 mx-auto w-[120px] h-[120px] rounded-[26px] bg-[#FFF9DB] border border-[#FDE68A] flex items-center justify-center text-[54px]">
              🐤
            </div>
            <p className="mt-6 text-[24px] font-semibold text-[#6B7280]">
              添加学习顾问未成功？可
              <button type="button" onClick={onAddAdvisor} className="text-[#EAB308] font-black ml-1">
                重新添加
              </button>
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-7 w-full h-[74px] rounded-full bg-[#FDE047] text-[#111827] text-[34px] font-black shadow-[0_12px_24px_-12px_rgba(250,204,21,0.65)] hover:brightness-105 active:scale-[0.99] transition-all"
            >
              去应用商店下载
            </button>
          </section>
        )}
      </div>
    </TabletLayout>
  )
}
