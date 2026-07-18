import type { Combatant } from "@/types/combat";
import HpBar from "@/components/HpBar";

export default function PlayerCombatantRow({
  combatant,
  isActive,
}: {
  combatant: Combatant;
  isActive: boolean;
}) {
  return (
    <li
      className={`flex flex-wrap items-center gap-4 rounded-lg border p-3 ${
        isActive ? "border-amber-400 bg-amber-50" : "border-zinc-200 bg-white"
      }`}
    >
      <div className="w-10 text-center font-mono text-sm text-zinc-500">{combatant.initiative}</div>

      <div className="w-32">
        <div className="font-medium text-zinc-900">{combatant.name}</div>
        <div className="text-xs text-zinc-400">{combatant.isPlayer ? "Player" : "NPC"}</div>
      </div>

      <HpBar currentHp={combatant.currentHp} maxHp={combatant.maxHp} />

      <div className="flex flex-wrap gap-2">
        {combatant.conditions.map((condition) => (
          <span key={condition} className="rounded-full bg-zinc-800 px-2 py-0.5 text-xs text-white">
            {condition}
          </span>
        ))}
      </div>
    </li>
  );
}
