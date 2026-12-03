const PRIMARY = {
  href: "https://nadoo-traffic-car.vercel.app",
  label: "🚦 자동차 유튜브 신호등",
};

const CHIPS = [
  { href: "https://nadoo-traffic-realestate.vercel.app", label: "부동산" },
  { href: "https://nadoo-traffic-coin.vercel.app", label: "코인" },
] as const;

const TAGLINE = "유튜브, 보기 전에 신호등부터 — AI가 볼만한 영상만 골라줘요";

const external = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

const chipClass =
  "rounded-full border border-line px-2 py-0.5 text-[11px] text-muted hover:border-gold/60 hover:text-gold";

function SignalChips() {
  return (
    <span className="inline-flex flex-wrap gap-1.5">
      {CHIPS.map((chip) => (
        <a key={chip.href} href={chip.href} {...external} className={chipClass}>
          {chip.label}
          <span className="sr-only"> (새 탭)</span>
        </a>
      ))}
    </span>
  );
}

function PrimaryLink({ className }: { className: string }) {
  return (
    <a href={PRIMARY.href} {...external} className={className}>
      {PRIMARY.label}
      <span className="sr-only"> (새 탭)</span>
    </a>
  );
}

/** 자동차 사이트용 나두 유튜브 신호등 안내. 본문 광고가 아니라 푸터·관련 링크용. */
export function YoutubeSignal({ variant = "line" }: { variant?: "line" | "card" }) {
  if (variant === "card") {
    return (
      <aside className="rounded-xl border border-line bg-card px-4 py-3 sm:px-5">
        <PrimaryLink className="text-sm text-paper hover:text-gold" />
        <p className="mt-1 text-xs leading-5 text-muted">{TAGLINE}</p>
        <div className="mt-2">
          <SignalChips />
        </div>
      </aside>
    );
  }

  return (
    <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs leading-6 text-muted">
      <PrimaryLink className="text-paper underline decoration-line underline-offset-4 hover:text-gold" />
      <span>{TAGLINE}</span>
      <SignalChips />
    </p>
  );
}
