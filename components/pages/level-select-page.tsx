"use client"

import { useState } from "react"
import { ChevronLeft } from "lucide-react"
import { TabletLayout } from "@/components/tablet-layout"

interface LevelSelectPageProps {
  onBack: () => void
  currentLevel?: string
  onSelectLevel?: (level: string) => void
}

const levels = [
  {
    id: "L1",
    name: "Beginner",
    gradient: "from-[#60D5A8] via-[#34D399] to-[#10B981]",
    tabActive: "bg-[#34D399]",
    accentColor: "#059669",
    accentLight: "#D1FAE5",
    age: "5-7 岁",
    totalUnits: 10,
    totalLessons: 40,
    duration: "约 5 个月",
    description: "专为零基础或英语启蒙阶段的小朋友设计。通过趣味互动和生动的场景对话，帮助孩子建立英语语感，掌握最基础的日常词汇和简单句型。",
    goals: [
      { icon: "🔤", title: "字母认读", desc: "26 个英文字母的认读、书写与自然发音" },
      { icon: "📚", title: "基础词汇", desc: "100+ 基础生活词汇（颜色、数字、动物、食物等）" },
      { icon: "👋", title: "日常表达", desc: "简单的日常打招呼、自我介绍和基础问答" },
      { icon: "🎵", title: "兴趣培养", desc: "通过歌曲、游戏和动画培养英语学习兴趣" },
      { icon: "👂", title: "听说启蒙", desc: "建立初步的英语听说能力和语感基础" },
    ],
    units: [
      "ABC Song", "Numbers Fun", "My Colors", "Animal Friends", "Yummy Food",
      "My Toys", "Happy Family", "Body Parts", "Fun Actions", "Goodbye Song",
    ],
  },
  {
    id: "L2",
    name: "Elementary",
    gradient: "from-[#A78BFA] via-[#8B5CF6] to-[#7C3AED]",
    tabActive: "bg-[#8B5CF6]",
    accentColor: "#6D28D9",
    accentLight: "#EDE9FE",
    age: "7-9 岁",
    totalUnits: 12,
    totalLessons: 48,
    duration: "约 6 个月",
    description: "适合有一定英语基础的小朋友。涵盖日常对话、基础语法和常见词汇，系统性地培养孩子的英语表达能力，建立完整的英语交流框架。",
    goals: [
      { icon: "💬", title: "日常对话", desc: "300+ 核心词汇，覆盖购物、问路、交友等生活场景" },
      { icon: "📝", title: "语法基础", desc: "掌握一般现在时、现在进行时等基础语法结构" },
      { icon: "🗣️", title: "口语表达", desc: "完整的日常对话能力，能够进行多轮英语交流" },
      { icon: "📖", title: "阅读理解", desc: "简单的英语阅读理解能力，看懂短篇英语故事" },
      { icon: "💭", title: "情感表达", desc: "能够用英语描述日常生活、表达喜好和感受" },
    ],
    units: [
      "Hello World", "My Family", "At School", "Food & Drinks", "Animals",
      "Colors & Shapes", "Weather & Seasons", "My Body", "Sports & Hobbies",
      "Around Town", "Travel & Transport", "Celebrations",
    ],
  },
  {
    id: "L3",
    name: "Intermediate",
    gradient: "from-[#F97316] via-[#EA580C] to-[#DC2626]",
    tabActive: "bg-[#EA580C]",
    accentColor: "#C2410C",
    accentLight: "#FFEDD5",
    age: "9-12 岁",
    totalUnits: 14,
    totalLessons: 56,
    duration: "约 7 个月",
    description: "面向有较好英语基础、需要进阶提升的小朋友。深入学习复杂语法、拓展词汇量，培养独立思考和用英语表达观点的能力，为未来的英语学习打下坚实基础。",
    goals: [
      { icon: "🎯", title: "词汇拓展", desc: "600+ 进阶词汇，涵盖学术和生活场景" },
      { icon: "📐", title: "复杂语法", desc: "过去时、将来时、条件句等复杂语法结构" },
      { icon: "🎤", title: "流利口语", desc: "流利的英语口语对话和简短的英文小演讲能力" },
      { icon: "✍️", title: "创意表达", desc: "英语故事复述、创意写作与独立表达观点" },
      { icon: "🌍", title: "文化交流", desc: "跨文化交流话题讨论（节日、科技、环保）" },
    ],
    units: [
      "Dream Jobs", "Amazing Science", "World Cultures", "Healthy Life",
      "Our Planet", "Tech World", "Great Stories", "Music & Art",
      "Space Adventure", "Time Travel", "Future Plans", "Global Friends",
      "Creative Minds", "Graduation Day",
    ],
  },
]

export function LevelSelectPage({ onBack, currentLevel = "L2", onSelectLevel }: LevelSelectPageProps) {
  const [selected, setSelected] = useState(currentLevel)
  const level = levels.find(l => l.id === selected)!
  const isCurrent = selected === currentLevel

  return (
    <TabletLayout noBg>
      <div className="absolute inset-0 overflow-hidden" style={{ background: "linear-gradient(160deg, #4C3A8F 0%, #5B4AA0 25%, #6B5BB2 50%, #7C6BC4 75%, #8B7BD4 100%)" }} />

      <div className="relative z-10 h-full flex flex-col font-sans">
        {/* 顶部导航 */}
        <div className="px-8 pt-7 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="返回"
              onClick={onBack}
              className="w-[44px] h-[44px] rounded-full bg-white/20 backdrop-blur-sm border border-white/25 flex items-center justify-center hover:bg-white/30 transition-all duration-200 active:scale-95"
            >
              <ChevronLeft className="w-5 h-5 text-white" strokeWidth={2.5} />
            </button>
            <h1 className="text-white font-black text-[20px] drop-shadow-sm" style={{ fontFamily: "'Nunito', system-ui, sans-serif" }}>选择级别</h1>
          </div>
          {!isCurrent && (
            <button
              type="button"
              onClick={() => onSelectLevel?.(selected)}
              className="flex items-center gap-2 bg-gradient-to-r from-[#FFB347] to-[#FF7A45] rounded-full px-5 py-2.5 hover:brightness-110 active:scale-[0.96] transition-all duration-200 shadow-[0_4px_16px_-4px_rgba(255,122,69,0.5)]"
            >
              <span className="text-white font-bold text-[13px]">切换到 {selected}</span>
            </button>
          )}
        </div>

        {/* 级别 Tab 切换 */}
        <div className="px-8 mt-5">
          <div className="flex bg-white/10 backdrop-blur-sm rounded-full p-1.5 border border-white/15">
            {levels.map((l) => {
              const isActive = selected === l.id
              const isCurrentLevel = currentLevel === l.id
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setSelected(l.id)}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-full font-bold text-[14px] transition-all duration-300 ${
                    isActive
                      ? `${l.tabActive} text-white shadow-[0_4px_16px_-4px_rgba(0,0,0,0.25)]`
                      : "text-white/50 hover:text-white/70"
                  }`}
                  style={{ fontFamily: "'Nunito', system-ui, sans-serif" }}
                >
                  <span className="font-black">{l.id}</span>
                  <span className="hidden sm:inline font-bold">{l.name}</span>
                  {isCurrentLevel && (
                    <span className={`w-[6px] h-[6px] rounded-full ${isActive ? "bg-white/60" : "bg-white/30"}`} />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* 级别详情内容（整页） */}
        <div className="flex-1 overflow-y-auto px-8 mt-5 pb-8">
          {/* 头部卡片 */}
          <div className={`bg-gradient-to-r ${level.gradient} rounded-[28px] p-6 relative overflow-hidden`}>
            <div className="absolute top-0 right-0 w-[120px] h-[120px] bg-white/10 rounded-bl-[100px]" />
            <div className="absolute bottom-0 left-0 w-[80px] h-[80px] bg-white/5 rounded-tr-[80px]" />
            <div className="relative z-10 flex items-center gap-5">
              <div className="w-[72px] h-[72px] rounded-[22px] bg-white/25 backdrop-blur-sm flex items-center justify-center shadow-[0_4px_16px_-4px_rgba(0,0,0,0.15)]">
                <span className="text-white font-black text-[28px] drop-shadow-sm" style={{ fontFamily: "'Nunito', system-ui, sans-serif" }}>{level.id}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-white font-black text-[24px]" style={{ fontFamily: "'Nunito', system-ui, sans-serif" }}>{level.name}</h2>
                  {isCurrent && (
                    <span className="bg-white/25 text-white text-[10px] font-bold rounded-full px-3 py-1">当前级别</span>
                  )}
                </div>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className="text-white/70 text-[12px] font-bold">适合 {level.age}</span>
                  <span className="text-white/30">·</span>
                  <span className="text-white/70 text-[12px] font-bold">{level.totalUnits} Units</span>
                  <span className="text-white/30">·</span>
                  <span className="text-white/70 text-[12px] font-bold">{level.totalLessons} 节课</span>
                  <span className="text-white/30">·</span>
                  <span className="text-white/70 text-[12px] font-bold">{level.duration}</span>
                </div>
              </div>
            </div>
          </div>

          {/* 级别简介 */}
          <div className="mt-5 bg-white/10 backdrop-blur-sm rounded-[22px] border border-white/10 p-5">
            <h3 className="text-white font-black text-[15px] mb-2" style={{ fontFamily: "'Nunito', system-ui, sans-serif" }}>级别简介</h3>
            <p className="text-white/75 text-[13px] leading-[1.8]">{level.description}</p>
          </div>

          {/* 学习目标 */}
          <div className="mt-5">
            <h3 className="text-white font-black text-[15px] mb-3 pl-1" style={{ fontFamily: "'Nunito', system-ui, sans-serif" }}>学习目标</h3>
            <div className="flex flex-col gap-2.5">
              {level.goals.map((goal, gi) => (
                <div key={gi} className="bg-white/10 backdrop-blur-sm rounded-[18px] border border-white/10 px-5 py-4 flex items-start gap-4">
                  <div className="w-[42px] h-[42px] rounded-[14px] flex items-center justify-center shrink-0 text-[20px]" style={{ background: level.accentLight }}>
                    {goal.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white font-bold text-[13px]">{goal.title}</h4>
                    <p className="text-white/60 text-[11px] leading-relaxed mt-0.5">{goal.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Unit 一览 */}
          <div className="mt-5">
            <h3 className="text-white font-black text-[15px] mb-3 pl-1" style={{ fontFamily: "'Nunito', system-ui, sans-serif" }}>Unit 一览（共 {level.totalUnits} 个）</h3>
            <div className="bg-white/10 backdrop-blur-sm rounded-[22px] border border-white/10 p-5">
              <div className="grid grid-cols-2 gap-2.5">
                {level.units.map((unit, ui) => (
                  <div key={ui} className="flex items-center gap-3 bg-white/8 rounded-[14px] px-4 py-3 border border-white/8">
                    <span className="text-white/30 font-black text-[12px] shrink-0 w-[20px] text-right" style={{ fontFamily: "'Nunito', system-ui, sans-serif" }}>{ui + 1}</span>
                    <span className="text-white/70 text-[12px] font-bold truncate">{unit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </TabletLayout>
  )
}
