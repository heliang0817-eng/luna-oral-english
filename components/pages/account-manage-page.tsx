"use client"

import { useState, useCallback } from "react"
import { ChevronLeft } from "lucide-react"
import { TabletLayout } from "@/components/tablet-layout"

interface AccountManagePageProps {
  onBack: () => void
  onLogout: () => void
}

const CN_DIGITS = ["零", "壹", "贰", "叁", "肆", "伍", "陆", "柒", "捌", "玖"]
const CN_OPS: Record<string, string> = { "+": "加", "-": "减", "×": "乘", "÷": "除" }

function numToCn(n: number): string {
  if (n < 0) return "负" + numToCn(-n)
  if (n <= 9) return CN_DIGITS[n]
  if (n <= 19) return "拾" + (n % 10 === 0 ? "" : CN_DIGITS[n % 10])
  const tens = Math.floor(n / 10)
  const ones = n % 10
  return CN_DIGITS[tens] + "拾" + (ones === 0 ? "" : CN_DIGITS[ones])
}

function generateMathProblem(): { display: string; answer: number } {
  const ops = ["+", "-", "×", "÷"]
  const op = ops[Math.floor(Math.random() * ops.length)]

  let a: number, b: number, answer: number

  switch (op) {
    case "+":
      a = Math.floor(Math.random() * 20) + 1
      b = Math.floor(Math.random() * 20) + 1
      answer = a + b
      break
    case "-":
      a = Math.floor(Math.random() * 20) + 5
      b = Math.floor(Math.random() * a) + 1
      answer = a - b
      break
    case "×":
      a = Math.floor(Math.random() * 9) + 2
      b = Math.floor(Math.random() * 9) + 2
      answer = a * b
      break
    case "÷":
      b = Math.floor(Math.random() * 8) + 2
      answer = Math.floor(Math.random() * 9) + 1
      a = b * answer
      break
    default:
      a = 1; b = 1; answer = 2
  }

  const display = `${numToCn(a)} ${CN_OPS[op]} ${numToCn(b)} = ？`
  return { display, answer }
}

type Step = "info" | "risk" | "lock" | "done"

export function AccountManagePage({ onBack, onLogout }: AccountManagePageProps) {
  const [step, setStep] = useState<Step>("info")
  const [problem, setProblem] = useState(() => generateMathProblem())
  const [lockInput, setLockInput] = useState("")
  const [lockError, setLockError] = useState(false)

  const handleStartDelete = () => setStep("risk")

  const handleConfirmRisk = useCallback(() => {
    const p = generateMathProblem()
    setProblem(p)
    setLockInput("")
    setLockError(false)
    setStep("lock")
  }, [])

  const handleLockSubmit = () => {
    const val = parseInt(lockInput, 10)
    if (val === problem.answer) {
      setStep("done")
    } else {
      setLockError(true)
      setTimeout(() => setLockError(false), 1500)
    }
  }

  const handleRefreshProblem = () => {
    setProblem(generateMathProblem())
    setLockInput("")
    setLockError(false)
  }

  if (step === "done") {
    return (
      <TabletLayout noBg>
        <div className="absolute inset-0 overflow-hidden" style={{ background: "linear-gradient(160deg, #B8B0E6 0%, #C5BEF0 25%, #D0C9F5 50%, #CBBEF2 75%, #D5CFF8 100%)" }} />
        <div className="relative z-10 h-full flex flex-col items-center justify-center font-sans px-10">
          <div className="bg-white rounded-[32px] shadow-[0_16px_48px_-12px_rgba(0,0,0,0.15)] px-10 py-10 max-w-[440px] w-full text-center">
            <div className="w-[72px] h-[72px] rounded-full bg-[#FEF2F2] flex items-center justify-center mx-auto mb-5">
              <svg className="w-[36px] h-[36px] text-[#EF4444]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
              </svg>
            </div>
            <h2 className="text-[22px] font-extrabold text-[#1A1A2E] mb-3">账号注销申请已提交</h2>
            <p className="text-[15px] text-[#64748B] leading-relaxed mb-2">您的账号将在 <span className="font-extrabold text-[#EF4444]">7天后</span> 被永久注销。</p>
            <p className="text-[14px] text-[#8B8BA0] leading-relaxed mb-8">在此期间，如果您重新登录该账号，注销申请将自动取消，账号及数据将恢复正常使用。</p>
            <button
              type="button"
              onClick={onLogout}
              className="w-full h-[50px] rounded-[16px] bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white text-[15px] font-extrabold shadow-[0_6px_20px_-4px_rgba(124,58,237,0.4)] active:scale-[0.98] transition-all"
            >
              知道了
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
        <header className="flex items-center justify-between px-8 pt-7 pb-4">
          <button
            type="button"
            aria-label="返回"
            onClick={step === "info" ? onBack : () => setStep("info")}
            className="w-[44px] h-[44px] rounded-full bg-white/20 backdrop-blur-sm border border-white/25 flex items-center justify-center hover:bg-white/30 transition-all duration-200 active:scale-95"
          >
            <ChevronLeft className="w-5 h-5 text-white" strokeWidth={2.5} />
          </button>
          <h1 className="text-[20px] font-extrabold text-white tracking-tight drop-shadow-sm">
            {step === "info" && "账户管理"}
            {step === "risk" && "注销账号"}
            {step === "lock" && "安全验证"}
          </h1>
          <div className="w-[44px]" />
        </header>

        <div className="flex-1 overflow-y-auto px-8 pb-20">
          <div className="max-w-[520px] mx-auto">

            {/* ========== 账户信息 ========== */}
            {step === "info" && (
              <>
                <div className="bg-white rounded-[24px] shadow-[0_8px_32px_-8px_rgba(0,0,0,0.1)] p-6">
                  {/* 头像 */}
                  <div className="flex items-center gap-5 pb-5 border-b border-[#F0F0F5]">
                    <div className="w-[72px] h-[72px] rounded-full border-2 border-[#7B8CDB]/40 p-[2px] shrink-0">
                      <div className="w-full h-full rounded-full bg-[#FFF5F0] overflow-hidden flex items-center justify-center">
                        <svg viewBox="0 0 100 100" className="w-[60px] h-[60px] translate-y-0.5">
                          <ellipse cx="50" cy="55" rx="35" ry="32" fill="#ffb74d" />
                          <circle cx="22" cy="28" r="12" fill="#ffb74d" /><circle cx="78" cy="28" r="12" fill="#ffb74d" />
                          <circle cx="22" cy="28" r="7" fill="#ffcc80" /><circle cx="78" cy="28" r="7" fill="#ffcc80" />
                          <ellipse cx="38" cy="52" rx="6" ry="7" fill="white" /><ellipse cx="62" cy="52" rx="6" ry="7" fill="white" />
                          <circle cx="38" cy="53" r="4" fill="#333" /><circle cx="62" cy="53" r="4" fill="#333" />
                          <circle cx="40" cy="51" r="1.5" fill="white" /><circle cx="64" cy="51" r="1.5" fill="white" />
                          <ellipse cx="50" cy="65" rx="5" ry="4" fill="#e65100" />
                          <path d="M45 72 Q50 78 55 72" stroke="#333" strokeWidth="2" fill="none" />
                        </svg>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-[13px] font-bold text-[#8B8BA0]">头像</span>
                      </div>
                    </div>
                  </div>

                  {/* 名字 */}
                  <div className="flex items-center justify-between py-5 border-b border-[#F0F0F5]">
                    <span className="text-[13px] font-bold text-[#8B8BA0]">学生英文名</span>
                    <span className="text-[16px] font-bold text-[#1A1A2E]">Lucky</span>
                  </div>

                  {/* 手机号 */}
                  <div className="flex items-center justify-between py-5">
                    <span className="text-[13px] font-bold text-[#8B8BA0]">绑定手机号</span>
                    <div className="flex items-center gap-2">
                      <div className="w-[24px] h-[24px] rounded-[7px] bg-[#EEF2FF] flex items-center justify-center">
                        <svg className="w-[13px] h-[13px] text-[#4F46E5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                      </div>
                      <span className="text-[16px] font-bold text-[#1A1A2E] tracking-wide">138****6789</span>
                    </div>
                  </div>
                </div>

                {/* 注销入口 */}
                <button
                  type="button"
                  onClick={handleStartDelete}
                  className="w-full mt-6 bg-white rounded-[20px] shadow-[0_4px_16px_-4px_rgba(0,0,0,0.08)] px-6 py-5 flex items-center justify-center gap-2.5 hover:bg-[#FFF5F5] transition-colors group"
                >
                  <svg className="w-[18px] h-[18px] text-[#EF4444]/70 group-hover:text-[#EF4444] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" /><path d="m15 9-6 6" /><path d="m9 9 6 6" />
                  </svg>
                  <span className="text-[15px] font-bold text-[#EF4444]/70 group-hover:text-[#EF4444] transition-colors">注销账号</span>
                </button>
              </>
            )}

            {/* ========== 注销风险告知 ========== */}
            {step === "risk" && (
              <div className="bg-white rounded-[24px] shadow-[0_8px_32px_-8px_rgba(0,0,0,0.1)] p-7">
                <div className="w-[60px] h-[60px] rounded-full bg-[#FEF2F2] flex items-center justify-center mx-auto mb-5">
                  <svg className="w-[30px] h-[30px] text-[#EF4444]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                    <path d="M12 9v4" /><path d="M12 17h.01" />
                  </svg>
                </div>
                <h2 className="text-[20px] font-extrabold text-[#1A1A2E] text-center mb-5">账号注销须知</h2>

                <div className="space-y-4 mb-6">
                  <div className="bg-[#FFF7ED] rounded-[16px] px-5 py-4 border border-[#FFEDD5]">
                    <p className="text-[14px] font-bold text-[#C2410C] mb-1.5">7天冷静期</p>
                    <p className="text-[13px] text-[#9A3412] leading-relaxed">提交注销申请后，账号将保留 <span className="font-extrabold">7天</span>。在此期间，您只需重新登录该账号，即可自动取消注销，恢复正常使用。</p>
                  </div>

                  <div className="bg-[#FEF2F2] rounded-[16px] px-5 py-4 border border-[#FECACA]">
                    <p className="text-[14px] font-bold text-[#991B1B] mb-1.5">注销后将永久失去</p>
                    <ul className="text-[13px] text-[#7F1D1D] leading-relaxed space-y-1.5">
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#EF4444] shrink-0" />
                        账号下所有学习记录、课程进度将被清除
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#EF4444] shrink-0" />
                        已购买的课程将无法恢复，剩余课时将作废
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#EF4444] shrink-0" />
                        获得的星星、成就、学习报告等数据将永久删除
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#EF4444] shrink-0" />
                        该手机号在注销完成后可重新注册，但数据不可恢复
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep("info")}
                    className="flex-1 h-[50px] rounded-[16px] bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white text-[15px] font-extrabold shadow-[0_6px_20px_-4px_rgba(124,58,237,0.4)] active:scale-[0.98] transition-all"
                  >
                    我再想想
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmRisk}
                    className="flex-1 h-[50px] rounded-[16px] border-2 border-[#E8E8F0] text-[#EF4444] text-[15px] font-bold hover:bg-[#FEF2F2] active:scale-[0.98] transition-all"
                  >
                    继续注销
                  </button>
                </div>
              </div>
            )}

            {/* ========== 儿童锁验证 ========== */}
            {step === "lock" && (
              <div className="bg-white rounded-[24px] shadow-[0_8px_32px_-8px_rgba(0,0,0,0.1)] p-7">
                <div className="w-[60px] h-[60px] rounded-full bg-[#EEF2FF] flex items-center justify-center mx-auto mb-5">
                  <svg className="w-[30px] h-[30px] text-[#4F46E5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
                <h2 className="text-[20px] font-extrabold text-[#1A1A2E] text-center mb-2">家长安全验证</h2>
                <p className="text-[13px] text-[#8B8BA0] text-center mb-6 font-medium">为了确保是家长本人操作，请计算以下算术题</p>

                {/* 算术题展示 */}
                <div className="bg-[#F8F7FF] rounded-[20px] px-6 py-5 mb-5 border-2 border-[#E8E5F5]">
                  <p className="text-[11px] font-bold text-[#8B8BA0] mb-3 text-center">请计算（大写数字）</p>
                  <p className="text-[28px] font-black text-[#4F46E5] text-center tracking-wider leading-tight">{problem.display}</p>
                </div>

                {/* 输入显示框 */}
                <div className={`w-full min-h-[56px] rounded-[16px] border-2 bg-[#FAFAFD] px-5 py-3 flex items-center justify-center mb-4 transition-all ${
                  lockError
                    ? "border-[#EF4444] animate-[shake_0.4s_ease-in-out]"
                    : lockInput ? "border-[#7C3AED]" : "border-[#E8E8F0]"
                }`}>
                  {lockInput ? (
                    <span className="text-[22px] font-black text-[#1A1A2E] tracking-widest">{lockInput}</span>
                  ) : (
                    <span className="text-[16px] text-[#C5C5D2] font-medium">点击下方数字键输入答案</span>
                  )}
                </div>
                {lockError && (
                  <p className="text-[12px] text-[#EF4444] font-bold text-center -mt-2 mb-3">答案不正确，请重新计算</p>
                )}

                {/* 中文数字键盘 */}
                <div className="grid grid-cols-5 gap-2 mb-4">
                  {CN_DIGITS.map((ch, i) => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => { setLockInput(prev => prev + String(i)); setLockError(false) }}
                      className="h-[46px] rounded-[12px] bg-[#F3F0FF] border border-[#E8E5F5] text-[18px] font-black text-[#4F46E5] hover:bg-[#EDE9FE] active:scale-95 active:bg-[#DDD6FE] transition-all"
                    >
                      {ch}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2 mb-5">
                  <button
                    type="button"
                    onClick={() => { setLockInput(prev => prev.slice(0, -1)); setLockError(false) }}
                    className="flex-1 h-[42px] rounded-[12px] bg-[#F8F8FC] border border-[#E8E8F0] text-[14px] font-bold text-[#64748B] hover:bg-[#F0F0F5] active:scale-95 transition-all flex items-center justify-center gap-1.5"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Z" /><path d="m18 9-6 6" /><path d="m12 9 6 6" /></svg>
                    退格
                  </button>
                  <button
                    type="button"
                    onClick={() => { setLockInput(""); setLockError(false) }}
                    className="flex-1 h-[42px] rounded-[12px] bg-[#F8F8FC] border border-[#E8E8F0] text-[14px] font-bold text-[#64748B] hover:bg-[#F0F0F5] active:scale-95 transition-all"
                  >
                    清空
                  </button>
                  <button
                    type="button"
                    onClick={handleRefreshProblem}
                    className="flex-1 h-[42px] rounded-[12px] bg-[#F8F8FC] border border-[#E8E8F0] text-[14px] font-bold text-[#7C3AED] hover:bg-[#F3F0FF] active:scale-95 transition-all flex items-center justify-center gap-1"
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21.5 2v6h-6" /><path d="M2.5 22v-6h6" />
                      <path d="M2 11.5a10 10 0 0 1 18.8-4.3" /><path d="M22 12.5a10 10 0 0 1-18.8 4.3" />
                    </svg>
                    换题
                  </button>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep("risk")}
                    className="flex-1 h-[50px] rounded-[16px] border-2 border-[#E8E8F0] text-[#64748B] text-[15px] font-bold hover:bg-[#F8F8FC] active:scale-[0.98] transition-all"
                  >
                    返回
                  </button>
                  <button
                    type="button"
                    onClick={handleLockSubmit}
                    disabled={!lockInput.trim()}
                    className="flex-1 h-[50px] rounded-[16px] bg-gradient-to-r from-[#EF4444] to-[#DC2626] text-white text-[15px] font-extrabold shadow-[0_6px_20px_-4px_rgba(239,68,68,0.4)] active:scale-[0.98] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    确认注销
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>

        {/* 底部 Logo */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 opacity-80">
          <div className="w-[24px] h-[24px] rounded-full overflow-hidden">
            <svg viewBox="0 0 32 32" className="w-full h-full">
              <circle cx="16" cy="16" r="16" fill="#FFE0BD" />
              <ellipse cx="16" cy="10" rx="10" ry="8" fill="#C45C26" />
              <circle cx="11" cy="16" r="2" fill="#333" /><circle cx="21" cy="16" r="2" fill="#333" />
              <path d="M12 21 Q16 24 20 21" stroke="#E57373" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            </svg>
          </div>
          <span className="text-[#6B7BFF]/70 font-bold tracking-wide text-sm">Luna口语</span>
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0) }
          20% { transform: translateX(-6px) }
          40% { transform: translateX(6px) }
          60% { transform: translateX(-4px) }
          80% { transform: translateX(4px) }
        }
      `}</style>
    </TabletLayout>
  )
}
