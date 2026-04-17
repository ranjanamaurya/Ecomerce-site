type Props = {
  value: number;
  reviewCount?: number;
  size?: "sm" | "md";
};

export function StarRating({ value, reviewCount, size = "md" }: Props) {
  const textSize = size === "sm" ? "text-xs" : "text-sm";
  const n = Number(value);
  const safe = Number.isFinite(n) ? Math.min(5, Math.max(0, n)) : 0;
  return (
    <div className={`flex flex-wrap items-center gap-1.5 ${textSize}`}>
      <span className="font-semibold tabular-nums text-neutral-900">
        {safe.toFixed(1)}
      </span>
      <span className="text-amber-500" aria-hidden>
        ★
      </span>
      {reviewCount != null ? (
        <span className="text-neutral-500">
          | {reviewCount.toLocaleString()} ratings
        </span>
      ) : null}
    </div>
  );
}
