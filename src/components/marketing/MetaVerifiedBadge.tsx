
// ── REUSABLE EXACT META VERIFIED BADGE (MATCHES OFFICIAL ASSETS) ──────────────
export function MetaVerifiedBadge({ className = "" }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-white border border-blue-200/90 shadow-sm shadow-blue-500/10 ${className}`}
    >
      <div className="flex items-center">
        {/* Official Meta Corporate Brand Logo (Mobius Symbol + Meta Wordmark) */}
        <img
          src="/logos/meta_official.svg"
          alt="Meta"
          width={100}
          height={20}
          className="h-4 sm:h-5 w-auto shrink-0"
        />
      </div>

      <div className="h-4 sm:h-5 w-[1.5px] bg-blue-200 mx-2.5 sm:mx-3 shrink-0" />

      <span className="text-sm sm:text-base font-bold text-[#0064E0] tracking-tight whitespace-nowrap">
        Verified Tech Provider
      </span>
    </div>
  );
}
