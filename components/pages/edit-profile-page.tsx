"use client"

import { useState, useRef } from "react"
import { ChevronLeft } from "lucide-react"
import { TabletLayout } from "@/components/tablet-layout"

interface EditProfilePageProps {
  onBack: () => void
}

const randomNames = [
  "Luna", "Oliver", "Mia", "Leo", "Sophia", "Max", "Chloe", "Ethan",
  "Lily", "Noah", "Emma", "Jack", "Ava", "Liam", "Zoe", "Lucas",
  "Ella", "Oscar", "Ruby", "Henry", "Grace", "Sam", "Ivy", "Finn",
  "Aria", "Charlie", "Daisy", "Tom", "Nora", "Ben", "Stella", "Dylan",
]

const avatarList: { id: string; bg: string; svg: React.ReactNode }[] = [
  {
    id: "bear",
    bg: "#FFF5F0",
    svg: (
      <svg viewBox="0 0 100 100" className="w-[90px] h-[90px] translate-y-1">
        <ellipse cx="50" cy="55" rx="35" ry="32" fill="#ffb74d" />
        <circle cx="22" cy="28" r="12" fill="#ffb74d" /><circle cx="78" cy="28" r="12" fill="#ffb74d" />
        <circle cx="22" cy="28" r="7" fill="#ffcc80" /><circle cx="78" cy="28" r="7" fill="#ffcc80" />
        <path d="M35 30 Q40 40 35 50" stroke="#e65100" strokeWidth="3" fill="none" />
        <path d="M65 30 Q60 40 65 50" stroke="#e65100" strokeWidth="3" fill="none" />
        <path d="M50 25 L50 35" stroke="#e65100" strokeWidth="3" />
        <ellipse cx="38" cy="52" rx="6" ry="7" fill="white" /><ellipse cx="62" cy="52" rx="6" ry="7" fill="white" />
        <circle cx="38" cy="53" r="4" fill="#333" /><circle cx="62" cy="53" r="4" fill="#333" />
        <circle cx="40" cy="51" r="1.5" fill="white" /><circle cx="64" cy="51" r="1.5" fill="white" />
        <ellipse cx="50" cy="65" rx="5" ry="4" fill="#e65100" />
        <path d="M45 72 Q50 78 55 72" stroke="#333" strokeWidth="2" fill="none" />
        <ellipse cx="35" cy="70" rx="8" ry="6" fill="#fff5e6" /><ellipse cx="65" cy="70" rx="8" ry="6" fill="#fff5e6" />
      </svg>
    ),
  },
  {
    id: "cat",
    bg: "#F0F4FF",
    svg: (
      <svg viewBox="0 0 100 100" className="w-[90px] h-[90px] translate-y-1">
        <ellipse cx="50" cy="58" rx="32" ry="30" fill="#90CAF9" />
        <polygon points="22,38 18,10 38,30" fill="#90CAF9" /><polygon points="78,38 82,10 62,30" fill="#90CAF9" />
        <polygon points="24,35 21,15 36,28" fill="#E3F2FD" /><polygon points="76,35 79,15 64,28" fill="#E3F2FD" />
        <ellipse cx="38" cy="52" rx="7" ry="8" fill="white" /><ellipse cx="62" cy="52" rx="7" ry="8" fill="white" />
        <circle cx="38" cy="53" r="4.5" fill="#1565C0" /><circle cx="62" cy="53" r="4.5" fill="#1565C0" />
        <circle cx="40" cy="51" r="1.5" fill="white" /><circle cx="64" cy="51" r="1.5" fill="white" />
        <ellipse cx="50" cy="64" rx="4" ry="3" fill="#F48FB1" />
        <path d="M46 67 Q50 72 54 67" stroke="#333" strokeWidth="1.5" fill="none" />
        <line x1="20" y1="55" x2="32" y2="58" stroke="#B0BEC5" strokeWidth="1.5" />
        <line x1="20" y1="62" x2="32" y2="61" stroke="#B0BEC5" strokeWidth="1.5" />
        <line x1="68" y1="58" x2="80" y2="55" stroke="#B0BEC5" strokeWidth="1.5" />
        <line x1="68" y1="61" x2="80" y2="62" stroke="#B0BEC5" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: "bunny",
    bg: "#FFF0F5",
    svg: (
      <svg viewBox="0 0 100 100" className="w-[90px] h-[90px] translate-y-1">
        <ellipse cx="50" cy="62" rx="30" ry="28" fill="#F8BBD0" />
        <ellipse cx="36" cy="28" rx="10" ry="24" fill="#F8BBD0" /><ellipse cx="64" cy="28" rx="10" ry="24" fill="#F8BBD0" />
        <ellipse cx="36" cy="28" rx="6" ry="18" fill="#FCE4EC" /><ellipse cx="64" cy="28" rx="6" ry="18" fill="#FCE4EC" />
        <ellipse cx="40" cy="56" rx="6" ry="7" fill="white" /><ellipse cx="60" cy="56" rx="6" ry="7" fill="white" />
        <circle cx="40" cy="57" r="4" fill="#333" /><circle cx="60" cy="57" r="4" fill="#333" />
        <circle cx="42" cy="55" r="1.5" fill="white" /><circle cx="62" cy="55" r="1.5" fill="white" />
        <ellipse cx="50" cy="67" rx="3.5" ry="2.5" fill="#E91E63" />
        <path d="M46 70 Q50 75 54 70" stroke="#333" strokeWidth="1.5" fill="none" />
        <ellipse cx="35" cy="68" rx="7" ry="5" fill="#FCE4EC" /><ellipse cx="65" cy="68" rx="7" ry="5" fill="#FCE4EC" />
      </svg>
    ),
  },
  {
    id: "fox",
    bg: "#FFF8F0",
    svg: (
      <svg viewBox="0 0 100 100" className="w-[90px] h-[90px] translate-y-1">
        <ellipse cx="50" cy="60" rx="32" ry="28" fill="#FF8A65" />
        <polygon points="24,42 16,12 42,34" fill="#FF8A65" /><polygon points="76,42 84,12 58,34" fill="#FF8A65" />
        <polygon points="26,40 20,18 40,32" fill="white" /><polygon points="74,40 80,18 60,32" fill="white" />
        <path d="M30 58 Q50 78 70 58" fill="white" />
        <ellipse cx="38" cy="50" rx="5" ry="6" fill="white" /><ellipse cx="62" cy="50" rx="5" ry="6" fill="white" />
        <circle cx="38" cy="51" r="3.5" fill="#4E342E" /><circle cx="62" cy="51" r="3.5" fill="#4E342E" />
        <circle cx="40" cy="49" r="1.3" fill="white" /><circle cx="64" cy="49" r="1.3" fill="white" />
        <ellipse cx="50" cy="60" rx="4" ry="3" fill="#333" />
      </svg>
    ),
  },
  {
    id: "penguin",
    bg: "#F0F8FF",
    svg: (
      <svg viewBox="0 0 100 100" className="w-[90px] h-[90px] translate-y-1">
        <ellipse cx="50" cy="58" rx="34" ry="32" fill="#37474F" />
        <ellipse cx="50" cy="64" rx="22" ry="22" fill="white" />
        <ellipse cx="39" cy="48" rx="7" ry="8" fill="white" /><ellipse cx="61" cy="48" rx="7" ry="8" fill="white" />
        <circle cx="39" cy="49" r="4" fill="#333" /><circle cx="61" cy="49" r="4" fill="#333" />
        <circle cx="41" cy="47" r="1.5" fill="white" /><circle cx="63" cy="47" r="1.5" fill="white" />
        <polygon points="50,56 44,64 56,64" fill="#FF9800" />
        <ellipse cx="20" cy="62" rx="8" ry="14" fill="#37474F" transform="rotate(-15 20 62)" />
        <ellipse cx="80" cy="62" rx="8" ry="14" fill="#37474F" transform="rotate(15 80 62)" />
        <ellipse cx="42" cy="82" rx="8" ry="4" fill="#FF9800" /><ellipse cx="58" cy="82" rx="8" ry="4" fill="#FF9800" />
      </svg>
    ),
  },
  {
    id: "panda",
    bg: "#F5F5F5",
    svg: (
      <svg viewBox="0 0 100 100" className="w-[90px] h-[90px] translate-y-1">
        <ellipse cx="50" cy="58" rx="34" ry="30" fill="white" />
        <circle cx="26" cy="32" r="12" fill="#333" /><circle cx="74" cy="32" r="12" fill="#333" />
        <ellipse cx="36" cy="50" rx="12" ry="13" fill="#333" /><ellipse cx="64" cy="50" rx="12" ry="13" fill="#333" />
        <ellipse cx="36" cy="50" rx="7" ry="8" fill="white" /><ellipse cx="64" cy="50" rx="7" ry="8" fill="white" />
        <circle cx="36" cy="51" r="4.5" fill="#333" /><circle cx="64" cy="51" r="4.5" fill="#333" />
        <circle cx="38" cy="49" r="1.5" fill="white" /><circle cx="66" cy="49" r="1.5" fill="white" />
        <ellipse cx="50" cy="63" rx="4.5" ry="3.5" fill="#333" />
        <path d="M46 67 Q50 72 54 67" stroke="#333" strokeWidth="1.5" fill="none" />
      </svg>
    ),
  },
]

export function EditProfilePage({ onBack }: EditProfilePageProps) {
  const [avatarId, setAvatarId] = useState("bear")
  const [customAvatarUrl, setCustomAvatarUrl] = useState<string | null>(null)
  const [englishName, setEnglishName] = useState("Lucky")
  const [birthday, setBirthday] = useState("")
  const [phone] = useState("138****6789")
  const [saved, setSaved] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const currentAvatar = avatarList.find(a => a.id === avatarId) || avatarList[0]

  const handleRandomAvatar = () => {
    setCustomAvatarUrl(null)
    const filtered = avatarList.filter(a => a.id !== avatarId)
    const pick = filtered[Math.floor(Math.random() * filtered.length)]
    setAvatarId(pick.id)
  }

  const handleUploadAvatar = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setCustomAvatarUrl(url)
    e.target.value = ""
  }

  const handleRandomName = () => {
    const filtered = randomNames.filter(n => n !== englishName)
    const pick = filtered[Math.floor(Math.random() * filtered.length)]
    setEnglishName(pick)
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => { setSaved(false); onBack() }, 1200)
  }

  return (
    <TabletLayout noBg>
      <div className="absolute inset-0 overflow-hidden" style={{ background: "linear-gradient(160deg, #B8B0E6 0%, #C5BEF0 25%, #D0C9F5 50%, #CBBEF2 75%, #D5CFF8 100%)" }} />

      <div className="relative z-10 h-full flex flex-col font-sans">
        {/* 顶部导航 */}
        <header className="flex items-center justify-between px-8 pt-7 pb-4">
          <button
            type="button"
            aria-label="返回"
            onClick={onBack}
            className="w-[44px] h-[44px] rounded-full bg-white/20 backdrop-blur-sm border border-white/25 flex items-center justify-center hover:bg-white/30 transition-all duration-200 active:scale-95"
          >
            <ChevronLeft className="w-5 h-5 text-white" strokeWidth={2.5} />
          </button>
          <h1 className="text-[20px] font-extrabold text-white tracking-tight drop-shadow-sm">编辑资料</h1>
          <div className="w-[44px]" />
        </header>

        <div className="flex-1 overflow-y-auto px-8 pb-20">
          <div className="max-w-[520px] mx-auto">

            {/* 头像区域 */}
            <div className="flex flex-col items-center mt-2 mb-8">
              <div className="w-[110px] h-[110px] rounded-full border-[3px] border-white/40 p-[2px] shadow-[0_8px_24px_-6px_rgba(0,0,0,0.15)] transition-all duration-300">
                <div className="w-full h-full rounded-full overflow-hidden flex items-center justify-center transition-colors duration-300" style={{ backgroundColor: customAvatarUrl ? "#E8E8F0" : currentAvatar.bg }}>
                  {customAvatarUrl ? (
                    <img src={customAvatarUrl} alt="自定义头像" className="w-full h-full object-cover" />
                  ) : (
                    currentAvatar.svg
                  )}
                </div>
              </div>
              <div className="flex items-center gap-3 mt-4">
                <button
                  type="button"
                  onClick={handleRandomAvatar}
                  className="flex items-center gap-1.5 h-[32px] px-4 rounded-full bg-white/20 backdrop-blur-sm border border-white/25 text-white/80 text-[12px] font-bold hover:bg-white/30 active:scale-95 transition-all"
                >
                  <svg className="w-[13px] h-[13px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21.5 2v6h-6" /><path d="M2.5 22v-6h6" />
                    <path d="M2 11.5a10 10 0 0 1 18.8-4.3" /><path d="M22 12.5a10 10 0 0 1-18.8 4.3" />
                  </svg>
                  随机头像
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-1.5 h-[32px] px-4 rounded-full bg-white/90 border border-white text-[#7C3AED] text-[12px] font-bold shadow-[0_2px_8px_-2px_rgba(0,0,0,0.1)] hover:bg-white active:scale-95 transition-all"
                >
                  <svg className="w-[13px] h-[13px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                    <circle cx="12" cy="13" r="4" />
                  </svg>
                  上传照片
                </button>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleUploadAvatar}
                className="hidden"
              />
            </div>

            {/* 表单区域 */}
            <div className="bg-white rounded-[24px] shadow-[0_8px_32px_-8px_rgba(0,0,0,0.1)] p-6 flex flex-col gap-5">

              {/* 学生英文名 */}
              <div>
                <label className="block text-[13px] font-bold text-[#8B8BA0] mb-2 ml-1">学生英文名</label>
                <div className="relative">
                  <input
                    type="text"
                    value={englishName}
                    onChange={(e) => setEnglishName(e.target.value)}
                    placeholder="请输入英文名"
                    className="w-full h-[52px] rounded-[16px] border-2 border-[#E8E8F0] bg-[#FAFAFD] px-4 pr-12 text-[16px] font-bold text-[#1A1A2E] placeholder-[#C5C5D2] focus:border-[#7C3AED] focus:ring-4 focus:ring-[#7C3AED]/10 focus:outline-none transition-all"
                  />
                  <button
                    type="button"
                    onClick={handleRandomName}
                    title="随机生成英文名"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-[34px] h-[34px] rounded-[10px] bg-[#F3E8FF] hover:bg-[#E9D5FF] flex items-center justify-center active:scale-90 transition-all"
                  >
                    <svg className="w-[18px] h-[18px] text-[#7C3AED]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21.5 2v6h-6" />
                      <path d="M2.5 22v-6h6" />
                      <path d="M2 11.5a10 10 0 0 1 18.8-4.3" />
                      <path d="M22 12.5a10 10 0 0 1-18.8 4.3" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* 分隔线 */}
              <div className="h-px bg-[#F0F0F5]" />

              {/* 学生生日 */}
              <div>
                <label className="block text-[13px] font-bold text-[#8B8BA0] mb-2 ml-1">学生生日</label>
                <input
                  type="date"
                  value={birthday}
                  onChange={(e) => setBirthday(e.target.value)}
                  className="w-full h-[52px] rounded-[16px] border-2 border-[#E8E8F0] bg-[#FAFAFD] px-4 text-[16px] font-bold text-[#1A1A2E] focus:border-[#7C3AED] focus:ring-4 focus:ring-[#7C3AED]/10 focus:outline-none transition-all appearance-none"
                  style={{ colorScheme: "light" }}
                />
                {!birthday && (
                  <p className="text-[11px] text-[#B0B0C0] font-medium mt-1.5 ml-1">设置生日后，Luna老师会在生日当天送上祝福哦~</p>
                )}
              </div>

              {/* 分隔线 */}
              <div className="h-px bg-[#F0F0F5]" />

              {/* 账号信息 */}
              <div>
                <label className="block text-[13px] font-bold text-[#8B8BA0] mb-2 ml-1">账号信息</label>
                <div className="w-full h-[52px] rounded-[16px] border-2 border-[#E8E8F0] bg-[#F5F5FA] px-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-[28px] h-[28px] rounded-[8px] bg-[#EEF2FF] flex items-center justify-center">
                      <svg className="w-[15px] h-[15px] text-[#4F46E5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </div>
                    <span className="text-[16px] font-bold text-[#1A1A2E] tracking-wide">{phone}</span>
                  </div>
                  <span className="text-[12px] font-medium text-[#B0B0C0]">已绑定</span>
                </div>
              </div>
            </div>

            {/* 隐私提示 */}
            <div className="flex items-start gap-2.5 mt-4 px-1">
              <svg className="w-[16px] h-[16px] shrink-0 mt-[1px] text-white/50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <p className="text-[11px] text-white/50 font-medium leading-relaxed">此处填写的学生敏感信息，斑马口语会基于个人信息保护政策进行妥善存储</p>
            </div>

            {/* 保存按钮 */}
            <button
              type="button"
              onClick={handleSave}
              disabled={!englishName.trim() || saved}
              className="w-full h-[54px] mt-6 rounded-[18px] bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white text-[16px] font-extrabold shadow-[0_8px_24px_-6px_rgba(124,58,237,0.4)] hover:shadow-[0_12px_32px_-6px_rgba(124,58,237,0.5)] hover:-translate-y-0.5 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {saved ? "已保存 ✓" : "保存修改"}
            </button>
          </div>
        </div>
      </div>
    </TabletLayout>
  )
}
