"use client"

import { TabletLayout } from "@/components/tablet-layout"

interface PostClassReportPageProps {
  onBack: () => void
}

const moods = [
  { label: "非常不喜欢", emoji: "😠" },
  { label: "不喜欢", emoji: "😞" },
  { label: "一般", emoji: "😐" },
  { label: "喜欢", emoji: "😆", active: true },
  { label: "非常喜欢", emoji: "🤩" },
]

export function PostClassReportPage({ onBack }: PostClassReportPageProps) {
  return (
    <TabletLayout noBg>
      <div className="absolute inset-0 bg-[linear-gradient(160deg,#6674F5_0%,#6F6CEA_42%,#8B7FE8_100%)]" />

      <div
        className="relative z-10 h-full px-10 pt-7 pb-8 font-sans"
        style={{ fontFamily: "'Nunito', 'SF Pro Rounded', system-ui, sans-serif" }}
      >
        <header className="h-[64px] flex items-center justify-center relative">
          <button
            type="button"
            onClick={onBack}
            aria-label="返回"
            className="absolute left-0 w-[46px] h-[46px] rounded-full bg-white/18 border border-white/28 flex items-center justify-center"
          >
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-[50px] leading-none font-black text-white tracking-tight drop-shadow-sm">Let&apos;s Go To The Beach</h1>
        </header>

        <div className="mt-5 grid grid-cols-[1.06fr_1fr] gap-5 h-[860px]">
          {/* 左侧 */}
          <div className="flex flex-col gap-4">
            <section className="relative rounded-[26px] bg-[#F7F8FC] border border-white/75 p-4 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.3)]">
              <div className="absolute left-[26px] right-[26px] -top-[10px] flex justify-between px-[8px]">
                {Array.from({ length: 10 }).map((_, i) => (
                  <span key={i} className="w-[18px] h-[10px] rounded-b-[8px] bg-[#6E76E6]/80" />
                ))}
              </div>

              <div className="rounded-[18px] overflow-hidden relative h-[360px]">
                <img src="/course-cover-1.png" alt="精彩瞬间" className="w-full h-full object-cover blur-sm scale-105" />
                <span className="absolute left-[10px] top-[10px] px-[10px] py-[4px] rounded-[8px] text-[16px] font-black text-white bg-[#6F7EF0]/95">
                  精彩瞬间
                </span>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="px-7 h-[70px] rounded-[20px] bg-black/45 text-white text-[36px] font-bold flex items-center">
                    精彩片段生产中
                  </div>
                </div>
                <p className="absolute right-[14px] bottom-[10px] text-[14px] font-bold text-white drop-shadow-sm">学习时间: 2026.05.07</p>
              </div>
            </section>

            <section className="flex-1 rounded-[28px] bg-[#6F79EA] border border-[#8A93F5] px-8 py-7 shadow-[0_20px_42px_-18px_rgba(0,0,0,0.25)]">
              <h2 className="text-white text-[48px] leading-[1.2] font-black tracking-tight">amy 完成了 Let&apos;s Go To The Beach</h2>
              <div className="mt-7 grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-white/88 text-[28px] font-medium">学习时长</p>
                  <p className="text-[#FDE68A] text-[64px] font-black leading-none mt-[10px]">
                    22 <span className="text-[28px] font-bold text-white/90">分钟</span>
                  </p>
                </div>
                <div>
                  <p className="text-white/88 text-[28px] font-medium">开口次数</p>
                  <p className="text-[#FDE68A] text-[64px] font-black leading-none mt-[10px]">
                    44 <span className="text-[28px] font-bold text-white/90">次</span>
                  </p>
                </div>
                <div>
                  <p className="text-white/88 text-[28px] font-medium">互动轮次</p>
                  <p className="text-[#FDE68A] text-[64px] font-black leading-none mt-[10px]">
                    238 <span className="text-[28px] font-bold text-white/90">轮</span>
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* 右侧 */}
          <div className="flex flex-col gap-4">
            <section className="rounded-[28px] bg-[#F7F8FC] border border-white/80 px-7 py-5 shadow-[0_16px_30px_-18px_rgba(0,0,0,0.28)]">
              <h3 className="text-center text-[44px] font-bold text-[#333648] tracking-tight">你喜欢今天的学习内容吗?</h3>
              <div className="mt-3 grid grid-cols-5 gap-2">
                {moods.map((item) => (
                  <div key={item.label} className="flex flex-col items-center gap-[2px]">
                    <span className={`text-[44px] leading-none ${item.active ? "" : "grayscale opacity-65"}`}>{item.emoji}</span>
                    <span className={`text-[14px] leading-none font-bold ${item.active ? "text-[#1F2338]" : "text-[#9AA0B2]"}`}>{item.label}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="relative flex-1 rounded-[30px] bg-[#F7F8FC] border border-white/80 px-8 pt-[80px] pb-6 shadow-[0_18px_36px_-20px_rgba(0,0,0,0.28)]">
              <div className="absolute left-1/2 -translate-x-1/2 top-0 -translate-y-1/2 px-[56px] h-[64px] rounded-[20px] bg-[linear-gradient(180deg,#90A5FF_0%,#6971F0_100%)] shadow-[0_14px_28px_-8px_rgba(84,96,221,0.55)] border border-white/60 flex items-center justify-center">
                <span className="text-[42px] font-black text-white tracking-tight">AI外教点评</span>
              </div>

              <p className="text-[17px] leading-[1.7] font-medium text-[#2B3046]">
                amy同学，今天表现棒极了！各个方面都有不错的发挥。继续保持这种学习劲头，相信你的英语会越来越棒！加油！
              </p>

              <div className="mt-5 text-center">
                <p className="text-[22px] leading-none font-black text-[#2F3660] tracking-tight">✦✦ 优秀表现 ✦✦</p>
              </div>

              <ul className="mt-3 space-y-2.5">
                <li className="flex items-start gap-2.5 text-[16px] leading-[1.55] text-[#2F3550] font-medium">
                  <span className="text-[#7B80E6] mt-[5px]">•</span>
                  <span>amy在本节课展示出了非常好的表达力，共完成了44次对话</span>
                </li>
                <li className="flex items-start gap-2.5 text-[16px] leading-[1.55] text-[#2F3550] font-medium">
                  <span className="text-[#7B80E6] mt-[5px]">•</span>
                  <span>
                    多个词汇发音清晰准确，比如 <span className="font-black text-[#6B6FD8]">“sun”</span>
                    <span className="inline-flex ml-[6px] w-[24px] h-[24px] rounded-full bg-[#7B80E6] items-center justify-center align-middle">
                      <svg className="w-[10px] h-[10px] text-white ml-[1px]" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-[16px] leading-[1.55] text-[#2F3550] font-medium">
                  <span className="text-[#7B80E6] mt-[5px]">•</span>
                  <span>
                    句子 <span className="font-black text-[#6B6FD8]">“I like playing on the beach.”</span>
                    <span className="inline-flex ml-[6px] w-[24px] h-[24px] rounded-full bg-[#7B80E6] items-center justify-center align-middle">
                      <svg className="w-[10px] h-[10px] text-white ml-[1px]" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                    说得非常流利！
                  </span>
                </li>
              </ul>

              <div className="mt-8 text-center">
                <p className="text-[21px] leading-none font-black text-[#79B7E7] tracking-tight">✦✦ 薄弱点分析 ✦✦</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </TabletLayout>
  )
}
