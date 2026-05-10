"use client"

import { TabletLayout } from "@/components/tablet-layout"
import { WhimsicalBackground } from "@/components/whimsical-background"

interface LevelConfirmPageProps {
  onConfirm: () => void
}

const levelOverview = {
  level: "L2",
  title: "自信表达者（Active Communicator）",
  keywords: ["听辨能力", "简单互动", "完整句式", "逻辑表达", "自信开口"],
}

const trialLanding = {
  heroTitle: "1节英语体验课包",
  heroSubtitle: "孩子更喜欢的趣味英语",
  hookText: "一节课即可看见孩子的互动表现与开口状态，帮助家长更安心判断后续学习路径。",
  valueTitle: "领取后你将获得",
  values: ["1节L2体验课（完整互动流程）", "课后学习反馈摘要（开口表现+发音观察）", "专属下一步学习建议", "课堂内听-看-说-练闭环体验"],
  trustTitle: "我们的背书",
  trustPoints: [
    "Luna AI外教全程引导，围绕口语表达设计互动任务",
    "分级课程体系已服务多年龄段孩子，路径清晰、节奏友好",
    "家长可同步查看学习反馈，孩子进步更可见",
  ],
}

export function LevelConfirmPage({ onConfirm }: LevelConfirmPageProps) {
  return (
    <TabletLayout noBg>
      <div className="absolute inset-0 bg-main-gradient overflow-hidden" />
      <WhimsicalBackground />

      <div className="relative z-10 h-full px-8 pt-8 pb-6 font-sans">
        <div className="h-full overflow-y-auto hide-scrollbar px-2 pb-[120px]">
          {/* 第一部分：轻量级别关键词 */}
          <section className="mx-auto w-full max-w-[760px] rounded-[24px] bg-white/90 backdrop-blur-2xl border border-white/70 shadow-[0_18px_38px_-16px_rgba(0,0,0,0.2)] px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="w-[56px] h-[56px] rounded-[16px] bg-gradient-to-br from-[#FFE066] via-[#FFB347] to-[#FF7A45] flex items-center justify-center shadow-[0_8px_18px_-8px_rgba(255,140,66,0.45)]">
                <span className="text-white font-black text-[24px] leading-none">L2</span>
              </div>
              <div>
                <p className="text-[11px] font-black tracking-wide uppercase text-[#7C3AED]">已匹配级别</p>
                <h1 className="text-[19px] leading-tight font-black text-[#1A1A2E]">{levelOverview.title}</h1>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {levelOverview.keywords.map((word) => (
                <span key={word} className="px-2.5 py-1 rounded-full bg-[#EEF2FF] border border-[#D7DDFF] text-[12px] font-bold text-[#4C1D95]">
                  {word}
                </span>
              ))}
            </div>
          </section>

          {/* 第二部分：体验课落地页营销主体 */}
          <section className="mx-auto mt-5 w-full max-w-[760px] rounded-[30px] bg-white/94 backdrop-blur-2xl border border-white/70 shadow-[0_24px_56px_-12px_rgba(0,0,0,0.2)] px-7 py-7">
            <div className="rounded-[22px] bg-[linear-gradient(145deg,#FFE5F4_0%,#FFD8EC_100%)] border border-[#FFC9E3] px-5 py-5 relative overflow-hidden">
              <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-white/30 blur-xl" />
              <p className="inline-flex px-3 py-1 rounded-full bg-white/70 text-[11px] font-black text-[#DB2777]">已为孩子匹配</p>
              <h2 className="mt-2 text-[30px] leading-tight font-black text-[#BE185D]">{trialLanding.heroTitle}</h2>
              <p className="mt-1 text-[14px] font-semibold text-[#9D174D]">{trialLanding.heroSubtitle}</p>
              <p className="mt-2 text-[13px] font-medium text-[#831843] leading-[1.7]">{trialLanding.hookText}</p>
              <div className="mt-4 grid grid-cols-4 gap-2">
                {["1节主课", "1次评估", "10+互动", "限时体验"].map((item) => (
                  <div key={item} className="rounded-[12px] bg-white px-2 py-2 text-center border border-[#FBCFE8]">
                    <p className="text-[14px] font-black text-[#DB2777] leading-none">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-[16px] border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-4">
              <p className="text-[13px] font-black text-[#334155]">{trialLanding.valueTitle}</p>
              <ul className="mt-2 space-y-1.5">
                {trialLanding.values.map((item) => (
                  <li key={item} className="text-[13px] text-[#475569] font-semibold leading-[1.6]">
                    · {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 rounded-[16px] border border-[#DDD6FE] bg-[#F5F3FF] px-4 py-4">
              <p className="text-[13px] font-black text-[#6D28D9]">单节体验课流程（转化钩子）</p>
              <div className="mt-2 space-y-1.5 text-[13px] font-semibold text-[#4C1D95]">
                <p>热身导入 → 主题词汇互动 → 句型表达练习</p>
                <p>口语输出挑战 → 课后反馈生成</p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-[16px] border border-[#FBCFE8] bg-[#FFF1F8] px-4 py-4">
                <p className="text-[13px] font-black text-[#BE185D]">解决学习难点</p>
                <p className="mt-1 text-[13px] font-semibold text-[#9D174D] leading-[1.65]">
                  没兴趣、坐不住、不自信开口、发音不标准等，均有针对性互动设计。
                </p>
              </div>
              <div className="rounded-[16px] border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-4">
                <p className="text-[13px] font-black text-[#1D4ED8]">每日学习闭环</p>
                <p className="mt-1 text-[13px] font-semibold text-[#1E3A8A] leading-[1.65]">
                  听（有声词卡）→ 看（情景动画）→ 说（开口跟读）→ 练（互动任务）
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-[16px] border border-[#FDE68A] bg-[#FFFBEB] px-4 py-4">
              <p className="text-[13px] font-black text-[#92400E]">{trialLanding.trustTitle}</p>
              <ul className="mt-2 space-y-1.5">
                {trialLanding.trustPoints.map((item) => (
                  <li key={item} className="text-[13px] text-[#7C2D12] font-semibold leading-[1.6]">
                    · {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="mx-auto mt-5 w-full max-w-[760px] rounded-[24px] bg-white/75 border border-white/60 px-5 py-4">
            <p className="text-[12px] text-[#64748B] font-semibold leading-[1.7]">
              完成 1 节体验课后，你将获得学习反馈摘要与下一阶段建议，再决定正式学习路径，选择更安心。
            </p>
          </section>
        </div>

        {/* 第三部分：固定悬浮按钮 */}
        <div className="absolute left-0 right-0 bottom-0 z-20 px-8 pb-6 pt-4 bg-gradient-to-t from-[#6B4BFF]/30 via-[#6B4BFF]/12 to-transparent">
          <div className="mx-auto w-full max-w-[760px]">
            <button
              type="button"
              onClick={onConfirm}
              className="w-full h-[56px] rounded-[18px] bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white text-[17px] font-extrabold shadow-[0_14px_30px_-10px_rgba(124,58,237,0.55)] hover:shadow-[0_18px_36px_-12px_rgba(124,58,237,0.65)] hover:-translate-y-0.5 active:scale-[0.99] transition-all duration-300"
            >
              立即领取1节体验课包
            </button>
          </div>
        </div>
      </div>
    </TabletLayout>
  )
}
