"use client";

import { useState } from "react";
import type { Combatant } from "@/types/combat";

export default function CombatantRow({
  combatant,
  isActive,
  onAdjustHp,
  onSetHp,
  onAddCondition,
  onRemoveCondition,
}: {
  combatant: Combatant;
  isActive: boolean;
  onAdjustHp: (id: string, delta: number) => void;
  onSetHp: (id: string, value: number) => void;
  onAddCondition: (id: string, condition: string) => void;
  onRemoveCondition: (id: string, condition: string) => void;
}) {
  const [conditionInput, setConditionInput] = useState("");

  function handleAddCondition(e: React.FormEvent) {
    e.preventDefault();
    const condition = conditionInput.trim();
    if (!condition) return;
    onAddCondition(combatant.id, condition);
    setConditionInput("");
  }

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

      <div className="flex items-center gap-2">
        <button
          onClick={() => onAdjustHp(combatant.id, -1)}
          className="h-7 w-7 rounded bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
        >
          −
        </button>
        <input
          type="number"
          value={combatant.currentHp}
          onChange={(e) => onSetHp(combatant.id, Number(e.target.value))}
          className="w-16 rounded border border-zinc-300 px-1 py-0.5 text-center"
        />
        <span className="text-sm text-zinc-400">/ {combatant.maxHp}</span>
        <button
          onClick={() => onAdjustHp(combatant.id, 1)}
          className="h-7 w-7 rounded bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
        >
          +
        </button>
      </div>

      <div className="flex flex-1 flex-wrap items-center gap-2">
        {combatant.conditions.map((condition) => (
          <span
            key={condition}
            className="flex items-center gap-1 rounded-full bg-zinc-800 px-2 py-0.5 text-xs text-white"
          >
            {condition}
            <button
              onClick={() => onRemoveCondition(combatant.id, condition)}
              className="text-zinc-300 hover:text-white"
            >
              ×
            </button>
          </span>
        ))}
        <form onSubmit={handleAddCondition} className="flex items-center gap-1">
          <input
            value={conditionInput}
            onChange={(e) => setConditionInput(e.target.value)}
            placeholder="add condition"
            className="w-28 rounded border border-zinc-300 px-2 py-0.5 text-xs"
          />
        </form>
      </div>
    </li>
  );
}
