"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { TabletLayout } from "@/components/tablet-layout"

interface SettingsPageProps {
  onBack: () => void
  onLogout: () => void
  onAccountManage?: () => void
}

export function SettingsPage({ onBack, onLogout, onAccountManage }: SettingsPageProps) {
  const [showLogoutModal, setShowLogoutModal] = useState(false)
  const [showPolicyModal, setShowPolicyModal] = useState<string | null>(null)

  const handleLogout = () => {
    setShowLogoutModal(false)
    onLogout()
  }

  return (
    <TabletLayout noBg>
      <div className="absolute inset-0 overflow-hidden" style={{ background: "linear-gradient(160deg, #B8B0E6 0%, #C5BEF0 25%, #D0C9F5 50%, #CBBEF2 75%, #D5CFF8 100%)" }} />

      <div className="relative z-10 h-full flex flex-col font-sans">
        <header className="flex items-center justify-between px-8 pt-7 pb-4">
          <button
            type="button"
            aria-label="返回"
            onClick={onBack}
            className="w-[44px] h-[44px] rounded-full bg-white/20 backdrop-blur-sm border border-white/25 flex items-center justify-center hover:bg-white/30 transition-all duration-200 active:scale-95"
          >
            <ChevronLeft className="w-5 h-5 text-white" strokeWidth={2.5} />
          </button>
          <h1 className="text-[20px] font-extrabold text-white tracking-tight drop-shadow-sm">设置</h1>
          <div className="w-[44px]" />
        </header>

        <div className="flex-1 overflow-y-auto px-8 pb-20">
          <div className="max-w-[600px] mx-auto">

            {/* 菜单组 — 账户 */}
            <div className="bg-white rounded-[20px] shadow-[0_4px_16px_-4px_rgba(0,0,0,0.08)] overflow-hidden divide-y divide-[#F0F0F5] mb-4">
              <SettingsItem
                icon={
                  <svg className="w-[22px] h-[22px]" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                }
                label="账户管理"
                onClick={() => onAccountManage?.()}
              />
            </div>

            {/* 菜单组 — 协议政策 */}
            <div className="bg-white rounded-[20px] shadow-[0_4px_16px_-4px_rgba(0,0,0,0.08)] overflow-hidden divide-y divide-[#F0F0F5] mb-4">
              <SettingsItem
                icon={
                  <svg className="w-[22px] h-[22px]" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                }
                label="Luna口语隐私政策"
                onClick={() => setShowPolicyModal("privacy")}
              />
              <SettingsItem
                icon={
                  <svg className="w-[22px] h-[22px]" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6" /><path d="M16 13H8" /><path d="M16 17H8" /><path d="M10 9H8" />
                  </svg>
                }
                label="Luna口语服务协议"
                onClick={() => setShowPolicyModal("service")}
              />
              <SettingsItem
                icon={
                  <svg className="w-[22px] h-[22px]" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" /><path d="M9 12l2 2 4-4" />
                  </svg>
                }
                label="儿童个人信息保护政策"
                onClick={() => setShowPolicyModal("children")}
              />
            </div>

            {/* 退出登录 */}
            <button
              type="button"
              onClick={() => setShowLogoutModal(true)}
              className="w-full bg-white rounded-[20px] shadow-[0_4px_16px_-4px_rgba(0,0,0,0.08)] px-6 py-5 flex items-center justify-center gap-2.5 hover:bg-[#FFF5F5] transition-colors group"
            >
              <svg className="w-[20px] h-[20px] text-[#EF4444] group-hover:text-[#DC2626] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              <span className="text-[16px] font-bold text-[#EF4444] group-hover:text-[#DC2626] transition-colors">退出登录</span>
            </button>

          </div>
        </div>

        {/* 底部 Logo */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 opacity-80">
          <div className="w-[24px] h-[24px] rounded-full overflow-hidden">
            <svg viewBox="0 0 32 32" className="w-full h-full">
              <circle cx="16" cy="16" r="16" fill="#FFE0BD" />
              <ellipse cx="16" cy="10" rx="10" ry="8" fill="#C45C26" />
              <circle cx="11" cy="16" r="2" fill="#333" />
              <circle cx="21" cy="16" r="2" fill="#333" />
              <path d="M12 21 Q16 24 20 21" stroke="#E57373" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            </svg>
          </div>
          <span className="text-[#6B7BFF]/70 font-bold tracking-wide text-sm">Luna口语</span>
        </div>
      </div>

      {/* 退出登录确认弹窗 */}
      {showLogoutModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowLogoutModal(false)} />
          <div className="relative bg-white rounded-[28px] px-8 py-7 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.2)] w-[360px] text-center">
            <div className="w-[56px] h-[56px] rounded-full bg-[#FEF2F2] flex items-center justify-center mx-auto mb-4">
              <svg className="w-[28px] h-[28px] text-[#EF4444]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </div>
            <h3 className="text-[18px] font-extrabold text-[#1A1A2E] mb-2">确认退出登录？</h3>
            <p className="text-[14px] text-[#8B8BA0] font-medium mb-6">退出后需要重新登录才能继续学习哦</p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 h-[46px] rounded-[14px] border-2 border-[#E8E8F0] text-[#64748B] text-[15px] font-bold hover:bg-[#F8F8FC] active:scale-[0.97] transition-all"
              >
                取消
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="flex-1 h-[46px] rounded-[14px] bg-gradient-to-r from-[#EF4444] to-[#DC2626] text-white text-[15px] font-bold shadow-[0_4px_16px_-4px_rgba(239,68,68,0.4)] hover:shadow-[0_8px_24px_-4px_rgba(239,68,68,0.5)] active:scale-[0.97] transition-all"
              >
                确认退出
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 政策/协议弹窗 */}
      {showPolicyModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowPolicyModal(null)} />
          <div className="relative bg-white rounded-[28px] shadow-[0_24px_48px_-12px_rgba(0,0,0,0.2)] w-[480px] max-h-[70%] flex flex-col overflow-hidden">
            <div className="px-7 pt-6 pb-4 border-b border-[#F0F0F5] flex items-center justify-between shrink-0">
              <h3 className="text-[17px] font-extrabold text-[#1A1A2E]">
                {showPolicyModal === "privacy" && "Luna口语隐私政策"}
                {showPolicyModal === "service" && "Luna口语服务协议"}
                {showPolicyModal === "children" && "儿童个人信息保护政策"}
              </h3>
              <button
                type="button"
                onClick={() => setShowPolicyModal(null)}
                className="w-[32px] h-[32px] rounded-[10px] bg-[#F5F5FA] flex items-center justify-center hover:bg-[#EDEDF5] active:scale-90 transition-all"
              >
                <svg className="w-4 h-4 text-[#8B8BA0]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-7 py-5">
              <div className="text-[14px] text-[#64748B] leading-relaxed space-y-4">
                {showPolicyModal === "privacy" && (
                  <>
                    <p className="font-bold text-[#1A1A2E]">更新日期：2025年1月1日</p>
                    <p>Luna口语（以下简称"我们"）深知个人信息对您的重要性，我们将按照法律法规的规定，保护您的个人信息及隐私安全。</p>
                    <p className="font-semibold text-[#1A1A2E]">一、我们如何收集和使用您的个人信息</p>
                    <p>我们会在您使用服务时收集您主动提供的信息，包括但不限于：手机号码、学生姓名、学生年龄等基础信息，用于为您提供个性化的学习服务。</p>
                    <p className="font-semibold text-[#1A1A2E]">二、我们如何存储您的个人信息</p>
                    <p>我们会采取加密等安全措施存储您的个人信息，存储期限为您使用服务期间及法律法规要求的最短期限。</p>
                    <p className="font-semibold text-[#1A1A2E]">三、您的权利</p>
                    <p>您有权访问、更正、删除您的个人信息，也有权撤回授权同意及注销账户。</p>
                  </>
                )}
                {showPolicyModal === "service" && (
                  <>
                    <p className="font-bold text-[#1A1A2E]">更新日期：2025年1月1日</p>
                    <p>欢迎使用Luna口语服务。在使用我们的服务前，请您仔细阅读以下条款。</p>
                    <p className="font-semibold text-[#1A1A2E]">一、服务内容</p>
                    <p>Luna口语为6-12岁儿童提供英语口语学习服务，包括课程内容、语音评测、学习进度管理等功能。</p>
                    <p className="font-semibold text-[#1A1A2E]">二、用户行为规范</p>
                    <p>用户应遵守法律法规，不得利用本服务从事违法活动。用户对其账户下的所有行为承担责任。</p>
                    <p className="font-semibold text-[#1A1A2E]">三、知识产权</p>
                    <p>本服务中的所有内容（包括但不限于课程、图片、音频等）的知识产权归Luna口语所有。</p>
                  </>
                )}
                {showPolicyModal === "children" && (
                  <>
                    <p className="font-bold text-[#1A1A2E]">更新日期：2025年1月1日</p>
                    <p>我们充分理解对儿童个人信息给予特殊保护的重要性，并将按照国家法律法规的规定保护儿童个人信息。</p>
                    <p className="font-semibold text-[#1A1A2E]">一、适用范围</p>
                    <p>本政策适用于14周岁以下的儿童用户。我们会在监护人知情同意后收集和使用儿童个人信息。</p>
                    <p className="font-semibold text-[#1A1A2E]">二、信息收集</p>
                    <p>我们仅收集实现服务所必需的最少信息，包括学生的基本信息（姓名、年龄、年级）和学习数据。</p>
                    <p className="font-semibold text-[#1A1A2E]">三、信息保护</p>
                    <p>我们采取严格的安全措施保护儿童个人信息，包括数据加密存储、访问权限控制等技术手段。监护人有权随时查看、更正或删除儿童的个人信息。</p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </TabletLayout>
  )
}

function SettingsItem({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full flex items-center justify-between px-6 py-5 hover:bg-[#FAFAFD] group transition-colors duration-150"
    >
      <div className="flex items-center gap-3.5">
        {icon}
        <span className="text-[16px] font-semibold text-[#1A1A2E] tracking-tight">{label}</span>
      </div>
      <ChevronRight className="w-[18px] h-[18px] text-[#C5C5D2]" strokeWidth={2} />
    </button>
  )
}
