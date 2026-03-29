"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { TabletLayout } from "@/components/tablet-layout"

interface ProfilePageProps {
  onBack: () => void
  onViewStudyManage: () => void
}

export function ProfilePage({ onBack, onViewStudyManage }: ProfilePageProps) {
  return (
    <TabletLayout noBg>
      <div className="absolute inset-0 overflow-hidden" style={{ background: "linear-gradient(160deg, #B8B0E6 0%, #C5BEF0 25%, #D0C9F5 50%, #CBBEF2 75%, #D5CFF8 100%)" }} />

      <div className="relative z-10 h-full flex flex-col font-sans">
        {/* 返回按钮 */}
        <div className="px-8 pt-7">
          <button
            type="button"
            aria-label="返回"
            onClick={onBack}
            className="w-[44px] h-[44px] rounded-full bg-white/20 backdrop-blur-sm border border-white/25 flex items-center justify-center hover:bg-white/30 transition-all duration-200 active:scale-95"
          >
            <ChevronLeft className="w-5 h-5 text-white" strokeWidth={2.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-8 pb-20">
          <div className="max-w-[800px] mx-auto">

            {/* 用户信息 */}
            <div className="flex items-center gap-4 mt-4 mb-7 ml-2">
              {/* 头像 */}
              <div className="w-[96px] h-[96px] rounded-full border-[2.5px] border-[#7B8CDB]/50 p-[2px]">
                <div className="w-full h-full rounded-full bg-[#FFF5F0] overflow-hidden flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="w-[84px] h-[84px] translate-y-1">
                    <ellipse cx="50" cy="55" rx="35" ry="32" fill="#ffb74d"/>
                    <circle cx="22" cy="28" r="12" fill="#ffb74d"/>
                    <circle cx="78" cy="28" r="12" fill="#ffb74d"/>
                    <circle cx="22" cy="28" r="7" fill="#ffcc80"/>
                    <circle cx="78" cy="28" r="7" fill="#ffcc80"/>
                    <path d="M35 30 Q40 40 35 50" stroke="#e65100" strokeWidth="3" fill="none"/>
                    <path d="M65 30 Q60 40 65 50" stroke="#e65100" strokeWidth="3" fill="none"/>
                    <path d="M50 25 L50 35" stroke="#e65100" strokeWidth="3"/>
                    <ellipse cx="38" cy="52" rx="6" ry="7" fill="white"/>
                    <ellipse cx="62" cy="52" rx="6" ry="7" fill="white"/>
                    <circle cx="38" cy="53" r="4" fill="#333"/>
                    <circle cx="62" cy="53" r="4" fill="#333"/>
                    <circle cx="40" cy="51" r="1.5" fill="white"/>
                    <circle cx="64" cy="51" r="1.5" fill="white"/>
                    <ellipse cx="50" cy="65" rx="5" ry="4" fill="#e65100"/>
                    <path d="M45 72 Q50 78 55 72" stroke="#333" strokeWidth="2" fill="none"/>
                    <ellipse cx="35" cy="70" rx="8" ry="6" fill="#fff5e6"/>
                    <ellipse cx="65" cy="70" rx="8" ry="6" fill="#fff5e6"/>
                  </svg>
                </div>
              </div>

              {/* 名字 + 编辑 + 星星 */}
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="text-[30px] font-black text-[#1A1A2E] tracking-tight leading-none">Lucky</span>
                  <button type="button" className="text-[#6B7BFF] hover:text-[#5563E8] transition-colors active:scale-90 p-0.5">
                    <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>
                  </button>
                </div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <svg className="w-[22px] h-[22px]" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="11" fill="#F59E0B"/>
                    <path d="M12 5.5L13.8 9.2L17.8 9.7L14.9 12.5L15.6 16.5L12 14.6L8.4 16.5L9.1 12.5L6.2 9.7L10.2 9.2L12 5.5Z" fill="white"/>
                  </svg>
                  <span className="text-[16px] font-black text-[#1A1A2E]">24</span>
                </div>
              </div>
            </div>

            {/* 学习数据 */}
            <div className="w-full flex gap-3 mb-4">
              <div className="flex-1 bg-white rounded-[16px] shadow-[0_2px_12px_-2px_rgba(0,0,0,0.06)] px-5 py-4 flex items-center gap-3.5">
                <div className="w-[42px] h-[42px] rounded-[12px] bg-[#EEF2FF] flex items-center justify-center flex-shrink-0">
                  <svg className="w-[22px] h-[22px]" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-baseline gap-1">
                    <span className="text-[22px] font-black text-[#1A1A2E] leading-none">12</span>
                    <span className="text-[12px] font-bold text-[#8B8BA0]">节</span>
                  </div>
                  <span className="text-[12px] font-medium text-[#8B8BA0] mt-1">累计学习课程</span>
                </div>
              </div>
              <div className="flex-1 bg-white rounded-[16px] shadow-[0_2px_12px_-2px_rgba(0,0,0,0.06)] px-5 py-4 flex items-center gap-3.5">
                <div className="w-[42px] h-[42px] rounded-[12px] bg-[#FFF5F0] flex items-center justify-center flex-shrink-0">
                  <svg className="w-[22px] h-[22px]" viewBox="0 0 24 24" fill="none" stroke="#F97316" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 18.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13Z"/><path d="M12 12v-2"/><path d="M12 8h.01"/><path d="M8.5 2.5 6 5"/><path d="M15.5 2.5 18 5"/><path d="M12 2v2"/></svg>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-baseline gap-1">
                    <span className="text-[22px] font-black text-[#1A1A2E] leading-none">328</span>
                    <span className="text-[12px] font-bold text-[#8B8BA0]">次</span>
                  </div>
                  <span className="text-[12px] font-medium text-[#8B8BA0] mt-1">累计开口次数</span>
                </div>
              </div>
            </div>

            {/* 菜单组 1 */}
            <div className="w-full bg-white rounded-[16px] shadow-[0_2px_12px_-2px_rgba(0,0,0,0.06)] overflow-hidden divide-y divide-[#F0F0F5]">
              <MenuItem
                icon={<svg className="w-[22px] h-[22px] text-[#4F46E5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></svg>}
                label="学习管理"
                onClick={onViewStudyManage}
              />
              <MenuItem
                icon={<svg className="w-[22px] h-[22px] text-[#4F46E5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 7h.01"/><path d="M17 7h.01"/><path d="M7 17h.01"/><path d="M17 17h.01"/><path d="M12 12h.01"/></svg>}
                label="兑换码"
                onClick={() => {}}
              />
            </div>

            {/* 间距 */}
            <div className="h-3" />

            {/* 菜单组 2 */}
            <div className="w-full bg-white rounded-[16px] shadow-[0_2px_12px_-2px_rgba(0,0,0,0.06)] overflow-hidden divide-y divide-[#F0F0F5]">
              <MenuItem
                icon={<svg className="w-[22px] h-[22px] text-[#4F46E5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>}
                label="客服"
                onClick={() => {}}
              />
              <MenuItem
                icon={<svg className="w-[22px] h-[22px] text-[#4F46E5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7h4"/><path d="M3 11h4"/><path d="M3 15h4"/><path d="M3 19h4"/></svg>}
                label="资质证照"
                onClick={() => {}}
              />
              <MenuItem
                icon={<svg className="w-[22px] h-[22px] text-[#4F46E5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>}
                label="设置"
                onClick={() => {}}
              />
            </div>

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
    </TabletLayout>
  )
}

function MenuItem({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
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
