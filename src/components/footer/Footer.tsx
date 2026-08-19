export default function Footer() {
  return (
    <footer className="border-t border-white/[0.05] py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-md bg-[#00F0FF] flex items-center justify-center flex-shrink-0">
            <span className="text-[#0A0A0A] text-[10px] font-bold leading-none">FB</span>
          </div>
          <span className="text-white/70 font-medium text-sm tracking-tight">FlowBridge</span>
        </div>

        <p className="font-mono text-[10px] tracking-[2px] text-white/20 text-center">
          EARLY-STAGE PROTOTYPE — NOT A PRODUCTION FINANCIAL SYSTEM
        </p>

        <p className="text-xs text-white/20">
          © {new Date().getFullYear()} FlowBridge
        </p>
      </div>
    </footer>
  )
}