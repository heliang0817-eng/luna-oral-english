"use client"

import { useState } from "react"
import { TabletLayout } from "@/components/tablet-layout"
import { WhimsicalBackground } from "@/components/whimsical-background"
import { ExitTestModal } from "@/components/modals"
import { demoTestQuestions } from "@/lib/demo-state"
import { X, ChevronLeft, ChevronRight, Check } from "lucide-react"

interface TestPageProps {
  onBack: () => void
  onComplete: () => void
}

export function TestPage({ onBack, onComplete }: TestPageProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<(number | number[] | null)[]>(
    new Array(demoTestQuestions.length).fill(null)
  )
  const [showExitModal, setShowExitModal] = useState(false)

  const question = demoTestQuestions[currentQuestion]
  const isMultipleChoice = question.selectionType === "multiple"
  const maxSelections = question.maxSelections ?? question.options.length
  const progress = ((currentQuestion + 1) / demoTestQuestions.length) * 100

  const isQuestionAnswered = (answer: number | number[] | null) => {
    if (Array.isArray(answer)) return answer.length > 0
    return answer !== null
  }

  const isOptionSelected = (answer: number | number[] | null, optionIndex: number) => {
    if (Array.isArray(answer)) return answer.includes(optionIndex)
    return answer === optionIndex
  }

  const handleSelectAnswer = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers]
    if (isMultipleChoice) {
      const current = Array.isArray(newAnswers[currentQuestion]) ? [...(newAnswers[currentQuestion] as number[])] : []
      const picked = current.includes(answerIndex)
      if (!picked && current.length >= maxSelections) return
      newAnswers[currentQuestion] = picked ? current.filter((idx) => idx !== answerIndex) : [...current, answerIndex]
      setSelectedAnswers(newAnswers)
      return
    }

    newAnswers[currentQuestion] = answerIndex
    setSelectedAnswers(newAnswers)
    if (currentQuestion < demoTestQuestions.length - 1) {
      setTimeout(() => setCurrentQuestion(currentQuestion + 1), 350)
    }
  }

  const handleNext = () => {
    if (currentQuestion < demoTestQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleComplete = () => {
    onComplete()
  }

  const isLastQuestion = currentQuestion === demoTestQuestions.length - 1
  const isAnswered = isQuestionAnswered(selectedAnswers[currentQuestion])

  return (
    <TabletLayout noBg>
      <div className="absolute inset-0 bg-main-gradient overflow-hidden" />
      <WhimsicalBackground />

      <div className="relative z-10 h-full flex flex-col font-sans">
        {/* 顶部 — 紧凑 */}
        <header className="px-8 pt-5 pb-3 flex-shrink-0">
          <div className="flex items-center justify-between mb-3">
            <button
              type="button"
              onClick={() => setShowExitModal(true)}
              className="group flex items-center gap-2 px-3.5 py-1.5 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/10 rounded-xl text-white text-[13px] font-bold transition-all duration-300"
            >
              <X className="w-3.5 h-3.5" strokeWidth={3} />
              退出
            </button>

            <div className="flex items-baseline gap-1">
              <span className="text-[24px] font-black text-white leading-none drop-shadow-sm">{currentQuestion + 1}</span>
              <span className="text-white/60 font-bold text-sm">/ {demoTestQuestions.length}</span>
            </div>

            <div className="w-[72px]" />
          </div>

          <div className="px-1">
            <div
              className="w-full h-3 bg-white/10 backdrop-blur-sm rounded-full overflow-hidden border border-white/10 shadow-inner"
              role="progressbar"
              aria-label="信息收集进度"
              aria-valuemin={0}
              aria-valuemax={demoTestQuestions.length}
              aria-valuenow={currentQuestion + 1}
            >
              <div
                className="h-full bg-gradient-to-r from-white/60 to-white rounded-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-[0_0_12px_rgba(255,255,255,0.4)]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </header>

        {/* 题目区域 — 可滚动 */}
        <div className="flex-1 min-h-0 overflow-y-auto px-8 py-4 hide-scrollbar">
          <div className="max-w-3xl w-full mx-auto">
            <div className="bg-white/95 backdrop-blur-2xl rounded-[28px] px-8 py-7 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.18)] border border-white relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-transparent pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 rounded-lg bg-[#6B7BFF]/10 text-[#4F46E5] text-[12px] font-black border border-[#6B7BFF]/20">
                    第 {currentQuestion + 1} 题
                  </span>
                  <span className="bg-[#F1F5F9] text-[#64748B] text-[10px] font-bold px-2 py-0.5 rounded-md border border-[#E2E8F0]">
                    {isMultipleChoice ? `多选（最多${maxSelections}项）` : "单选"}
                  </span>
                </div>

                <h2 className="text-[22px] font-black text-[#0F172A] mb-5 tracking-tight leading-tight" aria-live="polite">
                  {question.question}
                </h2>
                {isMultipleChoice && (
                  <p className="mb-4 text-[12px] font-semibold text-[#64748B]">
                    可多选，最多选择 {maxSelections} 项
                  </p>
                )}

                <div className="flex flex-col gap-2">
                  {question.options.map((option, index) => (
                    <button
                      type="button"
                      key={index}
                      onClick={() => handleSelectAnswer(index)}
                      aria-pressed={isOptionSelected(selectedAnswers[currentQuestion], index)}
                      className={`
                        relative px-4 py-3 rounded-[14px] border-[2px] text-left transition-all duration-300 flex items-center gap-3 group
                        ${isOptionSelected(selectedAnswers[currentQuestion], index)
                          ? "border-[#6B7BFF] bg-[#EEF2FF] shadow-[0_6px_16px_-4px_rgba(107,123,255,0.25)] scale-[1.01]"
                          : "border-[#F1F5F9] bg-[#F8FAFC] hover:border-[#CBD5E1] hover:bg-white hover:shadow-sm"
                        }
                      `}
                    >
                      <div className={`
                        w-[34px] h-[34px] rounded-[10px] flex items-center justify-center font-black text-sm border-2 transition-all duration-300 flex-shrink-0
                        ${isOptionSelected(selectedAnswers[currentQuestion], index)
                          ? "bg-[#6B7BFF] text-white border-[#5C6BC0] shadow-md"
                          : "bg-white text-[#94A3B8] border-[#E2E8F0] shadow-sm group-hover:border-[#CBD5E1] group-hover:text-[#64748B]"
                        }
                      `}>
                        {String.fromCharCode(65 + index)}
                      </div>

                      <span className={`text-[15px] font-bold transition-colors flex-1 ${isOptionSelected(selectedAnswers[currentQuestion], index) ? "text-[#0F172A]" : "text-[#475569] group-hover:text-[#0F172A]"}`}>
                        {option}
                      </span>

                      <div className={`w-5 h-5 rounded-full bg-[#10B981] flex items-center justify-center text-white transition-all duration-400 flex-shrink-0 ${isOptionSelected(selectedAnswers[currentQuestion], index) ? "opacity-100 scale-100" : "opacity-0 scale-50"}`}>
                        <Check className="w-3 h-3" strokeWidth={4} />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 底部导航 — 固定 */}
        <div className="flex-shrink-0 px-8 pb-5 pt-3">
          <div className="max-w-3xl w-full mx-auto flex items-center justify-between">
            <button
              type="button"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="h-[48px] px-6 text-[14px] font-bold rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 flex items-center gap-2 shadow-lg hover:-translate-y-0.5 active:scale-95"
            >
              <ChevronLeft className="w-4.5 h-4.5" strokeWidth={2.5} />
              上一题
            </button>

            <div className="flex gap-2 px-4 py-1.5 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 shadow-inner">
              {demoTestQuestions.map((_, index) => (
                <button
                  type="button"
                  key={index}
                  onClick={() => setCurrentQuestion(index)}
                  aria-current={currentQuestion === index ? "step" : undefined}
                  className={`
                    w-[34px] h-[34px] rounded-lg font-black text-xs transition-all duration-400 border-2
                    ${currentQuestion === index
                      ? "bg-white text-[#6B7BFF] border-white shadow-[0_4px_10px_-3px_rgba(255,255,255,0.4)] scale-110"
                      : isQuestionAnswered(selectedAnswers[index])
                        ? "bg-[#10B981]/80 text-white border-transparent"
                        : "bg-white/10 text-white/50 border-white/10 hover:bg-white/20 hover:text-white"
                    }
                  `}
                >
                  {index + 1}
                </button>
              ))}
            </div>

            <div className="w-[136px]">
              {isLastQuestion ? (
                <button
                  type="button"
                  onClick={handleComplete}
                  disabled={!isAnswered}
                  className="w-full h-[48px] text-[14px] font-black rounded-2xl bg-gradient-to-r from-[#FF7A45] to-[#FF5722] text-white shadow-[0_8px_24px_-6px_rgba(255,87,34,0.5)] hover:shadow-[0_12px_30px_-6px_rgba(255,87,34,0.6)] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-1.5"
                >
                  提交信息
                  <Check className="w-4 h-4" strokeWidth={3} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={!isAnswered}
                  className="w-full h-[48px] text-[14px] font-black rounded-2xl bg-gradient-to-r from-[#FF7A45] to-[#FF5722] text-white shadow-[0_8px_24px_-6px_rgba(255,87,34,0.5)] hover:shadow-[0_12px_30px_-6px_rgba(255,87,34,0.6)] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-1.5"
                >
                  下一题
                  <ChevronRight className="w-4.5 h-4.5" strokeWidth={3} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <ExitTestModal
        isOpen={showExitModal}
        onClose={() => setShowExitModal(false)}
        onConfirm={onBack}
      />
    </TabletLayout>
  )
}
