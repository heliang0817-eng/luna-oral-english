"use client"

import { ReactNode, useEffect } from "react"

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  children: ReactNode
}

export function Modal({ isOpen, onClose, children }: ModalProps) {
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="弹窗"
      tabIndex={-1}
    >
      <div 
        className="absolute inset-0 bg-[#372822]/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 bg-white rounded-[32px] shadow-2xl max-w-md w-full mx-4 overflow-hidden animate-in zoom-in-95 duration-200">
        {children}
      </div>
    </div>
  )
}

// 兑换成功弹窗
export function RedeemSuccessModal({ 
  isOpen, 
  onClose, 
  courseName = "英语启蒙课程 L1",
  onContinue 
}: { 
  isOpen: boolean
  onClose: () => void
  courseName?: string
  onContinue: () => void
}) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="p-10 text-center">
        <div className="w-24 h-24 rounded-full bg-[#7f9781]/20 flex items-center justify-center mx-auto mb-6">
          <svg className="w-12 h-12 text-[#7f9781]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-[#372822] mb-2">兑换成功！</h3>
        <p className="text-[#90857f] mb-2">恭喜您成功兑换</p>
        <p className="text-lg font-semibold text-[#787fff] mb-8">{courseName}</p>
        <button 
          type="button"
          onClick={onContinue}
          className="w-full h-14 text-lg font-semibold rounded-full bg-gradient-to-r from-[#ff956b] to-[#ff7043] text-white shadow-lg shadow-orange-200 hover:shadow-xl transition-all"
        >
          继续下一步
        </button>
      </div>
    </Modal>
  )
}

// 兑换失败弹窗
export function RedeemFailedModal({ 
  isOpen, 
  onClose,
  errorMessage = "兑换码无效或已被使用",
  onRetry
}: { 
  isOpen: boolean
  onClose: () => void
  errorMessage?: string
  onRetry: () => void
}) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="p-10 text-center">
        <div className="w-24 h-24 rounded-full bg-[#ff7070]/20 flex items-center justify-center mx-auto mb-6">
          <svg className="w-12 h-12 text-[#ff7070]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-[#372822] mb-2">兑换失败</h3>
        <p className="text-[#90857f] mb-8">{errorMessage}</p>
        <div className="flex gap-3">
          <button 
            type="button"
            onClick={onClose}
            className="flex-1 h-14 text-lg font-medium rounded-full border-2 border-[#e8e8e8] text-[#372822] hover:bg-[#f8f9f5] transition-colors"
          >
            取消
          </button>
          <button 
            type="button"
            onClick={onRetry}
            className="flex-1 h-14 text-lg font-semibold rounded-full bg-gradient-to-r from-[#ff956b] to-[#ff7043] text-white shadow-lg shadow-orange-200 hover:shadow-xl transition-all"
          >
            重新输入
          </button>
        </div>
      </div>
    </Modal>
  )
}

// 未解锁提示弹窗
export function LockedContentModal({ 
  isOpen, 
  onClose,
  contentName = "高级课程"
}: { 
  isOpen: boolean
  onClose: () => void
  contentName?: string
}) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="p-10 text-center">
        <div className="w-24 h-24 rounded-full bg-[#f8f9f5] flex items-center justify-center mx-auto mb-6">
          <svg className="w-12 h-12 text-[#90857f]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-[#372822] mb-2">内容未解锁</h3>
        <p className="text-[#90857f] mb-2">课程将按学习计划每周自动解锁</p>
        <p className="text-sm text-[#90857f] mb-8">
          「{contentName}」将在对应周自动解锁，购买课程后下周起每周解锁 2 节新课程。
        </p>
        <button 
          type="button"
          onClick={onClose}
          className="w-full h-14 text-lg font-semibold rounded-full bg-gradient-to-r from-[#787fff] to-[#6b70f7] text-white shadow-lg shadow-purple-200 hover:shadow-xl transition-all"
        >
          我知道了
        </button>
      </div>
    </Modal>
  )
}

// 退出测试确认弹窗
export function ExitTestModal({ 
  isOpen, 
  onClose,
  onConfirm
}: { 
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
}) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="p-10 text-center">
        <div className="w-24 h-24 rounded-full bg-[#ff956b]/20 flex items-center justify-center mx-auto mb-6">
          <svg className="w-12 h-12 text-[#ff956b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-[#372822] mb-2">确定要退出吗？</h3>
        <p className="text-[#90857f] mb-8">退出后当前填写的信息将不会保存，需要重新填写</p>
        <div className="flex gap-3">
          <button 
            type="button"
            onClick={onClose}
            className="flex-1 h-14 text-lg font-medium rounded-full border-2 border-[#e8e8e8] text-[#372822] hover:bg-[#f8f9f5] transition-colors"
          >
            继续填写
          </button>
          <button 
            type="button"
            onClick={onConfirm}
            className="flex-1 h-14 text-lg font-semibold rounded-full bg-[#ff7070] text-white hover:bg-[#ff5555] transition-colors"
          >
            确认退出
          </button>
        </div>
      </div>
    </Modal>
  )
}

// 通用确认弹窗
export function ConfirmModal({ 
  isOpen, 
  onClose,
  onConfirm,
  title,
  message,
  confirmText = "确认",
  cancelText = "取消",
  variant = "default"
}: { 
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  message: string
  confirmText?: string
  cancelText?: string
  variant?: "default" | "destructive"
}) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="p-10 text-center">
        <h3 className="text-2xl font-bold text-[#372822] mb-2">{title}</h3>
        <p className="text-[#90857f] mb-8">{message}</p>
        <div className="flex gap-3">
          <button 
            type="button"
            onClick={onClose}
            className="flex-1 h-14 text-lg font-medium rounded-full border-2 border-[#e8e8e8] text-[#372822] hover:bg-[#f8f9f5] transition-colors"
          >
            {cancelText}
          </button>
          <button 
            type="button"
            onClick={onConfirm}
            className={`flex-1 h-14 text-lg font-semibold rounded-full text-white transition-all ${
              variant === "destructive" 
                ? "bg-[#ff7070] hover:bg-[#ff5555]" 
                : "bg-gradient-to-r from-[#ff956b] to-[#ff7043] shadow-lg shadow-orange-200 hover:shadow-xl"
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </Modal>
  )
}
