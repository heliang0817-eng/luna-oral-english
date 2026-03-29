export function WhimsicalBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      {/* Soft ambient glow */}
      <div className="absolute top-[-8%] right-[-5%] w-[600px] h-[600px] bg-white/[0.06] rounded-full blur-[90px]" />
      <div className="absolute bottom-[-12%] left-[-5%] w-[600px] h-[500px] bg-[#FFD89B]/[0.07] rounded-full blur-[80px]" />
      <div className="absolute top-[40%] left-[50%] -translate-x-1/2 w-[400px] h-[400px] bg-[#C4B5FD]/[0.05] rounded-full blur-[100px]" />

      {/* Big fluffy clouds */}
      <svg className="absolute top-[3%] right-[25%] opacity-[0.07] imp-sway" width="260" height="100" viewBox="0 0 260 100"><ellipse cx="90" cy="60" rx="70" ry="30" fill="white" /><ellipse cx="150" cy="48" rx="55" ry="28" fill="white" /><ellipse cx="120" cy="68" rx="85" ry="28" fill="white" /><ellipse cx="60" cy="52" rx="40" ry="22" fill="white" /><ellipse cx="190" cy="55" rx="45" ry="22" fill="white" /></svg>
      <svg className="absolute bottom-[15%] left-[30%] opacity-[0.05] imp-sway" style={{ animationDelay: "2s" }} width="220" height="85" viewBox="0 0 220 85"><ellipse cx="75" cy="50" rx="60" ry="26" fill="white" /><ellipse cx="130" cy="40" rx="48" ry="24" fill="white" /><ellipse cx="100" cy="58" rx="75" ry="24" fill="white" /><ellipse cx="170" cy="48" rx="38" ry="20" fill="white" /></svg>

      {/* Hearts */}
      <svg className="absolute top-[12%] left-[6%] w-16 h-16 imp-float" viewBox="0 0 40 40" fill="white" opacity="0.08"><path d="M20 35 C10 25 2 18 2 12 C2 6 7 2 12 2 C15 2 18 4 20 7 C22 4 25 2 28 2 C33 2 38 6 38 12 C38 18 30 25 20 35Z" /></svg>
      <svg className="absolute bottom-[30%] right-[8%] w-12 h-12 imp-float-slow" style={{ animationDelay: "1.5s" }} viewBox="0 0 40 40" fill="white" opacity="0.06"><path d="M20 35 C10 25 2 18 2 12 C2 6 7 2 12 2 C15 2 18 4 20 7 C22 4 25 2 28 2 C33 2 38 6 38 12 C38 18 30 25 20 35Z" /></svg>

      {/* Moon crescent */}
      <svg className="absolute top-[8%] right-[8%] w-20 h-20 imp-float-slow" viewBox="0 0 50 50" opacity="0.06"><circle cx="25" cy="25" r="20" fill="white" /><circle cx="32" cy="20" r="16" fill="currentColor" className="text-[#6C5CE7]" /></svg>

      {/* Big soft flower petals */}
      <svg className="absolute top-[22%] left-[12%] w-20 h-20 imp-float" style={{ animationDelay: "0.6s" }} viewBox="0 0 60 60" fill="white" opacity="0.07"><ellipse cx="30" cy="14" rx="10" ry="12" /><ellipse cx="14" cy="30" rx="12" ry="10" /><ellipse cx="46" cy="30" rx="12" ry="10" /><ellipse cx="30" cy="46" rx="10" ry="12" /><circle cx="30" cy="30" r="8" /></svg>
      <svg className="absolute bottom-[22%] left-[60%] w-16 h-16 imp-float-slow" style={{ animationDelay: "1.2s" }} viewBox="0 0 60 60" fill="white" opacity="0.05"><ellipse cx="30" cy="14" rx="10" ry="12" /><ellipse cx="14" cy="30" rx="12" ry="10" /><ellipse cx="46" cy="30" rx="12" ry="10" /><ellipse cx="30" cy="46" rx="10" ry="12" /><circle cx="30" cy="30" r="8" /></svg>

      {/* Rainbow arc */}
      <svg className="absolute top-[50%] left-[2%] w-28 h-16 opacity-[0.04] imp-sway" style={{ animationDelay: "1s" }} viewBox="0 0 120 60" fill="none"><path d="M10 55 C10 20 110 20 110 55" stroke="white" strokeWidth="8" strokeLinecap="round" /><path d="M20 55 C20 28 100 28 100 55" stroke="white" strokeWidth="6" strokeLinecap="round" /><path d="M32 55 C32 36 88 36 88 55" stroke="white" strokeWidth="4" strokeLinecap="round" /></svg>

      {/* Large bubbles */}
      <div className="absolute top-[30%] left-[3%] w-14 h-14 rounded-full bg-white/[0.05] imp-float-slow" style={{ animationDelay: "0.5s" }} />
      <div className="absolute top-[16%] right-[18%] w-10 h-10 rounded-full bg-white/[0.06]" />
      <div className="absolute bottom-[18%] right-[14%] w-16 h-16 rounded-full bg-white/[0.04] imp-float" style={{ animationDelay: "1.5s" }} />
      <div className="absolute top-[60%] left-[20%] w-12 h-12 rounded-full bg-white/[0.04] imp-float" style={{ animationDelay: "0.8s" }} />
      <div className="absolute bottom-[40%] right-[35%] w-8 h-8 rounded-full bg-white/[0.05]" />

      {/* Wavy bottom hills */}
      <svg className="absolute bottom-0 left-0 right-0 opacity-[0.06]" viewBox="0 0 1366 120" preserveAspectRatio="none"><path d="M0 65 C200 30 400 75 600 50 C800 28 1000 68 1200 42 C1300 32 1366 55 1366 55 V120 H0Z" fill="white" /><path d="M0 85 C300 58 600 95 900 62 C1100 45 1300 78 1366 68 V120 H0Z" fill="white" /></svg>

      {/* Big rounded ABC letters */}
      <span className="absolute top-[14%] left-[46%] text-white/[0.06] text-[100px] font-black rotate-[-10deg] select-none" style={{ fontFamily: "'Nunito', 'SF Pro Rounded', system-ui" }}>A</span>
      <span className="absolute top-[44%] right-[4%] text-white/[0.05] text-[90px] font-black rotate-[14deg] select-none" style={{ fontFamily: "'Nunito', 'SF Pro Rounded', system-ui" }}>B</span>
      <span className="absolute bottom-[22%] left-[6%] text-white/[0.045] text-[80px] font-black rotate-[-6deg] select-none" style={{ fontFamily: "'Nunito', 'SF Pro Rounded', system-ui" }}>C</span>
      <span className="absolute bottom-[8%] right-[32%] text-white/[0.035] text-[70px] font-black rotate-[8deg] select-none" style={{ fontFamily: "'Nunito', 'SF Pro Rounded', system-ui" }}>D</span>
    </div>
  )
}
