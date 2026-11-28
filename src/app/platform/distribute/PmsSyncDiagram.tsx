import { LuArrowUpDown } from "react-icons/lu";

const BOX = "rounded-2xl bg-white p-4 shadow-[0_4px_24px_rgba(30,13,1,0.05)]";
const LABEL = "text-[10px] font-medium tracking-[0.14em] uppercase";

// OTAs + website → Channel Manager ⇅ your PMS
export function PmsSyncDiagram() {
  return (
    <div className="rounded-3xl bg-[#F7F3EF] p-4 md:p-6">
      <div className="grid grid-cols-2 gap-3">
        <div className={BOX}>
          <p className={`${LABEL} text-[#1E0D01]/50`}>OTAs</p>
          <p className="mt-1 text-sm font-medium text-[#1E0D01]">Booking.com, MakeMyTrip +300</p>
        </div>
        <div className={BOX}>
          <p className={`${LABEL} text-[#1E0D01]/50`}>Your website</p>
          <p className="mt-1 text-sm font-medium text-[#1E0D01]">Booking Engine</p>
        </div>
      </div>

      <LuArrowUpDown aria-hidden className="mx-auto my-3 h-4 w-4 text-primary" />

      <div className="rounded-2xl bg-[#1E0D01] p-5 text-white">
        <p className={`${LABEL} text-primary`}>Bookingjini</p>
        <p className="mt-1 font-heading text-xl font-semibold">Channel Manager</p>
        <p className="mt-1 text-xs text-white/70">One room count, every rate, every channel.</p>
      </div>

      <p className="mx-auto my-3 w-fit rounded-full bg-[#FFF1E6] px-3 py-1 text-[11px] font-medium text-primary">
        Two-way sync, every few seconds
      </p>

      <div className={BOX}>
        <p className={`${LABEL} text-[#1E0D01]/50`}>Your PMS</p>
        <p className="mt-1 text-sm font-medium text-[#1E0D01]">Front office, billing, reports</p>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-[#1E0D01]/60">
          <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
          Booking #4821 received
        </p>
      </div>
    </div>
  );
}
