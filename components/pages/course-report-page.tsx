"use client"

import { TabletLayout } from "@/components/tablet-layout"

interface CourseReportPageProps {
  onBack: () => void
  courseTitle?: string
  onUpgradeAnnual?: () => void
}

const EMOTIONS = [
  { label: "非常不喜欢", face: "😠" },
  { label: "不喜欢", face: "😞" },
  { label: "一般", face: "🙂" },
  { label: "喜欢", face: "😆", active: true },
  { label: "非常喜欢", face: "🤩" },
]

export function CourseReportPage({ onBack, courseTitle, onUpgradeAnnual }: CourseReportPageProps) {
  const title = courseTitle && courseTitle.trim() ? courseTitle.replace("体验课 · ", "") : "Let's Go To The Beach"

  return (
    <TabletLayout noBg>
      <div className="absolute inset-0 bg-[linear-gradient(160deg,#7D89FF_0%,#7F7BEF_45%,#8F80EC_100%)]" />

      <div
        className="relative z-10 h-full px-[70px] pt-[46px] pb-[40px] font-sans"
        style={{ fontFamily: "'Nunito', 'SF Pro Rounded', system-ui, sans-serif" }}
      >
        <button
          type="button"
          aria-label="返回"
          onClick={onBack}
          className="absolute left-[48px] top-[46px] w-[54px] h-[54px] rounded-full bg-white/28 border border-white/45 flex items-center justify-center shadow-[0_8px_18px_-8px_rgba(0,0,0,0.25)]"
        >
          <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <h1 className="text-center text-[56px] leading-none font-black text-white drop-shadow-sm tracking-tight" style={{ fontFamily: "'Nunito', system-ui, sans-serif" }}>
          {title}
        </h1>

        <div className="mt-[34px] grid grid-cols-[1.02fr_1.08fr] gap-[26px] h-[850px]">
          <div className="flex flex-col gap-[18px]">
            <div className="relative rounded-[26px] bg-[#F8F9FF] border border-white/75 p-[16px] pb-[14px] shadow-[0_20px_40px_-18px_rgba(0,0,0,0.3)]">
              <div className="absolute left-[32px] right-[32px] -top-[12px] flex justify-between px-[12px]">
                {Array.from({ length: 8 }).map((_, i) => (
                  <span key={i} className="w-[24px] h-[12px] rounded-b-[9px] bg-[#7B83E4]/75" />
                ))}
              </div>

              <div className="rounded-[18px] overflow-hidden relative h-[404px]">
                <img src="/course-cover-1.png" alt="课程精彩回放" className="w-full h-full object-cover" />
                <span className="absolute left-[12px] top-[10px] px-[10px] py-[4px] rounded-[8px] text-[18px] font-extrabold text-white bg-[#6F7EF0]/92">
                  精彩瞬间
                </span>

                <div className="absolute inset-0 flex items-center justify-center">
                  <button type="button" className="w-[88px] h-[88px] rounded-full bg-black/36 border border-white/45 flex items-center justify-center">
                    <svg className="w-[34px] h-[34px] text-white ml-[4px]" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </button>
                </div>

                <p className="absolute right-[14px] bottom-[12px] text-[16px] font-bold text-white drop-shadow-sm">学习时间: 2025.02.10</p>
              </div>

              <button type="button" className="mt-[12px] w-full text-center text-[19px] font-bold text-[#5F74CF]">
                点击查看完整回放 &gt;
              </button>
            </div>

            <div className="rounded-[28px] bg-[#7480EA] border border-[#8691F3] px-[30px] py-[26px] shadow-[0_20px_42px_-18px_rgba(0,0,0,0.25)]">
              <h2 className="text-white text-[36px] leading-[1.2] font-black tracking-tight drop-shadow-sm">
                Eason 完成了第1节Luna口语学习
              </h2>
              <div className="mt-[24px] grid grid-cols-2 gap-[10px] items-center text-center">
                <div>
                  <p className="text-white/86 text-[28px] font-medium">学习时长</p>
                  <p className="text-white text-[62px] font-black leading-none mt-[10px]">
                    50 <span className="text-[30px] font-bold">分钟</span>
                  </p>
                </div>
                <div className="border-l border-white/40">
                  <p className="text-white/86 text-[28px] font-medium">口语练习</p>
                  <p className="text-white text-[62px] font-black leading-none mt-[10px]">
                    128 <span className="text-[30px] font-bold">次</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-[20px]">
            <div className="rounded-[30px] bg-[#F7F8FC] border border-white/80 px-[34px] py-[22px] shadow-[0_18px_36px_-20px_rgba(0,0,0,0.26)]">
              <h3 className="text-center text-[18px] font-bold text-[#333648] tracking-tight">你喜欢今天的学习内容吗?</h3>
              <div className="mt-[14px] grid grid-cols-5 gap-[12px]">
                {EMOTIONS.map((item) => (
                  <div key={item.label} className="flex flex-col items-center gap-[4px]">
                    <span className={`text-[34px] leading-none ${item.active ? "" : "grayscale opacity-70"}`}>{item.face}</span>
                    <span className={`text-[14px] leading-none font-bold ${item.active ? "text-[#1F2338]" : "text-[#9AA0B2]"}`}>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex-1 rounded-[30px] bg-[#F7F8FC] border border-white/80 px-[34px] pt-[84px] pb-[26px] shadow-[0_18px_36px_-20px_rgba(0,0,0,0.28)] overflow-hidden">
              <div className="absolute left-1/2 -translate-x-1/2 top-0 -translate-y-1/2 px-[50px] h-[56px] rounded-[20px] bg-[linear-gradient(180deg,#8BA2FF_0%,#6C72F3_100%)] shadow-[0_14px_28px_-8px_rgba(84,96,221,0.55)] border border-white/60 flex items-center justify-center">
                <span className="text-[16px] font-black text-white tracking-tight">AI外教点评</span>
              </div>

              <p className="text-[16px] leading-[1.55] font-medium text-[#2B3046]">
                Eason在 “{title}” 上课堂积极跟读、响应互动，能完成单词与句型的基础表达，投入度良好!
              </p>

              <div className="mt-[18px] text-center">
                <p className="text-[20px] leading-none font-black text-[#2F3660] tracking-tight">✦✦ 优秀表现 ✦✦</p>
              </div>

              <ul className="mt-[12px] space-y-[10px]">
                <li className="flex items-start gap-[10px] text-[15px] leading-[1.5] text-[#2F3550] font-medium">
                  <span className="text-[#7B80E6] mt-[6px]">•</span>
                  <span>Eason在本节课展示出了非常好的表达力，共完成了 3 次对话。</span>
                </li>
                <li className="flex items-start gap-[10px] text-[15px] leading-[1.5] text-[#2F3550] font-medium">
                  <span className="text-[#7B80E6] mt-[6px]">•</span>
                  <span>
                    多个词汇发音清晰准确，比如 “fish”
                    <span className="inline-flex ml-[8px] w-[30px] h-[30px] rounded-full bg-[#7B80E6] items-center justify-center align-middle">
                      <svg className="w-[12px] h-[12px] text-white ml-[1px]" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                    和 “beach”
                    <span className="inline-flex ml-[8px] w-[30px] h-[30px] rounded-full bg-[#7B80E6] items-center justify-center align-middle">
                      <svg className="w-[12px] h-[12px] text-white ml-[1px]" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                    。
                  </span>
                </li>
              </ul>

              <div className="mt-[16px] text-center">
                <p className="text-[20px] leading-none font-black text-[#B45309] tracking-tight">✦✦ 薄弱表现 ✦✦</p>
              </div>

              <ul className="mt-[10px] space-y-[10px]">
                <li className="flex items-start gap-[10px] text-[15px] leading-[1.5] text-[#6B3E15] font-medium">
                  <span className="text-[#F59E0B] mt-[6px]">•</span>
                  <span>在长句表达时会有停顿，完整句输出稳定性还有提升空间。</span>
                </li>
                <li className="flex items-start gap-[10px] text-[15px] leading-[1.5] text-[#6B3E15] font-medium">
                  <span className="text-[#F59E0B] mt-[6px]">•</span>
                  <span>个别尾音（如 /ch/）清晰度不稳定，建议增加跟读巩固练习。</span>
                </li>
              </ul>

              {/* 完整报告解锁层 */}
              <div className="absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#F7F8FC] via-[#F7F8FC]/96 to-transparent flex flex-col items-center justify-end pb-[22px] px-6">
                <div className="w-full rounded-[16px] border border-[#E5E7EB] bg-white/88 backdrop-blur-sm px-4 py-3 text-center">
                  <button
                    type="button"
                    onClick={onUpgradeAnnual}
                    className="h-[40px] px-5 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white text-[13px] font-bold shadow-[0_10px_18px_-8px_rgba(124,58,237,0.55)] hover:-translate-y-0.5 active:scale-[0.98] transition-all"
                  >
                    开启正式课程，循序渐进提升孩子英语表达力
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </TabletLayout>
  )
}
