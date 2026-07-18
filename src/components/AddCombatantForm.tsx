"use client";

import { useState } from "react";

type NewCombatant = {
  name: string;
  initiative: number;
  maxHp: number;
  isPlayer: boolean;
};

export default function AddCombatantForm({
  onAdd,
}: {
  onAdd: (combatant: NewCombatant) => void;
}) {
  const [name, setName] = useState("");
  const [initiative, setInitiative] = useState("");
  const [maxHp, setMaxHp] = useState("");
  const [isPlayer, setIsPlayer] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || initiative === "" || maxHp === "") return;

    onAdd({
      name: name.trim(),
      initiative: Number(initiative),
      maxHp: Number(maxHp),
      isPlayer,
    });

    setName("");
    setInitiative("");
    setMaxHp("");
    setIsPlayer(false);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-3 rounded-lg border border-zinc-200 bg-white p-4">
      <label className="flex flex-col gap-1 text-sm text-zinc-600">
        Name
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-36 rounded border border-zinc-300 px-2 py-1"
          placeholder="Goblin"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm text-zinc-600">
        Initiative
        <input
          type="number"
          value={initiative}
          onChange={(e) => setInitiative(e.target.value)}
          className="w-20 rounded border border-zinc-300 px-2 py-1"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm text-zinc-600">
        Max HP
        <input
          type="number"
          value={maxHp}
          onChange={(e) => setMaxHp(e.target.value)}
          className="w-20 rounded border border-zinc-300 px-2 py-1"
        />
      </label>
      <label className="flex items-center gap-2 pb-1.5 text-sm text-zinc-600">
        <input
          type="checkbox"
          checked={isPlayer}
          onChange={(e) => setIsPlayer(e.target.checked)}
        />
        Player character
      </label>
      <button
        type="submit"
        className="rounded bg-zinc-900 px-4 py-1.5 text-sm text-white hover:bg-zinc-700"
      >
        Add Combatant
      </button>
    </form>
  );
}
