"use client"

import { TabletLayout } from "@/components/tablet-layout"

interface AnnualPackagePageProps {
  onBack: () => void
  onPay?: () => void
}

export function AnnualPackagePage({ onBack, onPay }: AnnualPackagePageProps) {
  return (
    <TabletLayout noBg>
      <div className="absolute inset-0 bg-[linear-gradient(160deg,#7D89FF_0%,#7F7BEF_45%,#8F80EC_100%)]" />

      <div className="relative z-10 h-full px-10 pt-8 pb-7" style={{ fontFamily: "'Nunito', 'SF Pro Rounded', system-ui, sans-serif" }}>
        <button
          type="button"
          aria-label="返回"
          onClick={onBack}
          className="w-[46px] h-[46px] rounded-full bg-white/22 border border-white/40 flex items-center justify-center shadow-[0_8px_18px_-8px_rgba(0,0,0,0.25)]"
        >
          <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <div className="mt-5 grid grid-cols-[1.03fr_1fr] gap-7 h-[860px]">
          <div className="rounded-[30px] bg-white/92 border border-white/70 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.28)] p-8">
            <p className="inline-flex px-3 py-1 rounded-full text-[12px] font-black text-[#5B3FD1] bg-[#EEE9FF] border border-[#D9CEFF]">
              年包升级
            </p>
            <h1 className="mt-4 text-[42px] leading-[1.08] font-black text-[#1F2542] tracking-tight">
              解锁全年课程 + 全部课程报告
            </h1>
            <p className="mt-4 text-[16px] leading-[1.6] font-medium text-[#4B5563]">
              购买年包后，不仅解锁全部课程内容，还可查看每节课的完整学习报告，
              包含更详细的发音分析、能力趋势和个性化提升建议。
            </p>

            <div className="mt-7 rounded-[22px] bg-[#F7F8FF] border border-[#E5E7FF] p-5">
              <p className="text-[14px] font-black text-[#4C1D95]">年包权益</p>
              <ul className="mt-3 space-y-2.5">
                {[
                  "全年课程内容全部解锁，学习节奏更连贯",
                  "全部课程报告解锁，随时回看学习表现",
                  "更详细的AI分析：发音细项 + 薄弱点追踪 + 提升建议",
                  "家长端可查看阶段性成长趋势",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[14px] leading-[1.55] text-[#374151] font-medium">
                    <span className="mt-1 w-[7px] h-[7px] rounded-full bg-[#7C3AED]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-[30px] bg-white/94 border border-white/70 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.28)] p-8 flex flex-col">
            <p className="text-[14px] font-black text-[#6B7280]">推荐方案</p>
            <h2 className="mt-2 text-[30px] font-black text-[#1F2542]">Luna口语年包</h2>
            <p className="mt-1 text-[13px] font-semibold text-[#6B7280]">适合持续提升口语表达的家庭</p>

            <div className="mt-7 rounded-[22px] bg-[linear-gradient(145deg,#F3EDFF_0%,#EEE8FF_100%)] border border-[#DDD1FF] px-6 py-6">
              <p className="text-[13px] font-bold text-[#6D28D9]">限时优惠价</p>
              <div className="mt-2 flex items-end gap-2">
                <span className="text-[44px] leading-none font-black text-[#5B21B6]">¥899</span>
                <span className="text-[16px] font-bold text-[#7C3AED] mb-1">/ 年</span>
              </div>
              <p className="mt-2 text-[12px] font-medium text-[#6B7280]">首年优惠价，按年订阅更划算</p>
            </div>

            <div className="mt-6 rounded-[16px] bg-[#F9FAFB] border border-[#E5E7EB] p-4">
              <p className="text-[13px] font-bold text-[#374151]">包含内容</p>
              <div className="mt-2 grid grid-cols-2 gap-2.5 text-[12px] font-semibold text-[#4B5563]">
                <span className="rounded-[10px] bg-white border border-[#E5E7EB] px-2.5 py-2 text-center">全年课程</span>
                <span className="rounded-[10px] bg-white border border-[#E5E7EB] px-2.5 py-2 text-center">全部课程报告</span>
                <span className="rounded-[10px] bg-white border border-[#E5E7EB] px-2.5 py-2 text-center">详细学习分析</span>
                <span className="rounded-[10px] bg-white border border-[#E5E7EB] px-2.5 py-2 text-center">成长趋势跟踪</span>
              </div>
            </div>

            <div className="mt-auto">
              <button
                type="button"
                onClick={onPay}
                className="w-full h-[48px] rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white text-[15px] font-black shadow-[0_14px_24px_-12px_rgba(124,58,237,0.65)] hover:-translate-y-0.5 active:scale-[0.98] transition-all"
              >
                立即购买年包
              </button>
              <p className="mt-2 text-center text-[11px] font-medium text-white/80">点击即视为同意《年包服务协议》与《自动续费规则》</p>
            </div>
          </div>
        </div>
      </div>
    </TabletLayout>
  )
}
