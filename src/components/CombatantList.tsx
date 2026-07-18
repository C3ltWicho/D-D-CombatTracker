import type { Combatant } from "@/types/combat";
import CombatantRow from "@/components/CombatantRow";

export default function CombatantList({
  combatants,
  activeIndex,
  onAdjustHp,
  onSetHp,
  onAddCondition,
  onRemoveCondition,
}: {
  combatants: Combatant[];
  activeIndex: number;
  onAdjustHp: (id: string, delta: number) => void;
  onSetHp: (id: string, value: number) => void;
  onAddCondition: (id: string, condition: string) => void;
  onRemoveCondition: (id: string, condition: string) => void;
}) {
  if (combatants.length === 0) {
    return <p className="text-zinc-400">No combatants yet. Add one above.</p>;
  }

  return (
    <ul className="flex flex-col gap-2">
      {combatants.map((combatant, index) => (
        <CombatantRow
          key={combatant.id}
          combatant={combatant}
          isActive={index === activeIndex}
          onAdjustHp={onAdjustHp}
          onSetHp={onSetHp}
          onAddCondition={onAddCondition}
          onRemoveCondition={onRemoveCondition}
        />
      ))}
    </ul>
  );
}
