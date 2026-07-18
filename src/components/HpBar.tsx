function hpColor(percent: number): string {
  if (percent > 0.5) return "bg-emerald-500";
  if (percent > 0.25) return "bg-amber-500";
  return "bg-red-500";
}

export default function HpBar({ currentHp, maxHp }: { currentHp: number; maxHp: number }) {
  const percent = maxHp > 0 ? Math.max(0, Math.min(1, currentHp / maxHp)) : 0;

  return (
    <div className="h-3 w-32 overflow-hidden rounded-full bg-zinc-200">
      <div
        className={`h-full rounded-full transition-all ${hpColor(percent)}`}
        style={{ width: `${percent * 100}%` }}
      />
    </div>
  );
}
