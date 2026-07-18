"use client";

import { use, useEffect, useState } from "react";
import type { Encounter } from "@/types/combat";
import { getSocket } from "@/lib/socket";
import PlayerCombatantRow from "@/components/PlayerCombatantRow";
import DiceRoller from "@/components/DiceRoller";

export default function PlayPage({
  params,
}: {
  params: Promise<{ encounterId: string }>;
}) {
  const { encounterId } = use(params);
  const [encounter, setEncounter] = useState<Encounter | null>(null);

  useEffect(() => {
    const socket = getSocket();
    socket.emit("encounter:join", encounterId);

    function handleState(state: Encounter) {
      setEncounter(state);
    }
    socket.on("encounter:state", handleState);
    return () => {
      socket.off("encounter:state", handleState);
    };
  }, [encounterId]);

  if (!encounter) {
    return (
      <div className="flex min-h-screen items-center justify-center text-zinc-400">
        Waiting for the GM to start the encounter...
      </div>
    );
  }

  const activeName = encounter.combatants[encounter.activeIndex]?.name;

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 p-8">
      <div className="rounded-lg border border-zinc-200 bg-white p-4">
        <div className="text-sm text-zinc-400">Round {encounter.round}</div>
        <div className="text-lg font-semibold text-zinc-900">
          {activeName ? `${activeName}'s turn` : "Waiting for combatants..."}
        </div>
      </div>

      <ul className="flex flex-col gap-2">
        {encounter.combatants.map((combatant, index) => (
          <PlayerCombatantRow
            key={combatant.id}
            combatant={combatant}
            isActive={index === encounter.activeIndex}
          />
        ))}
      </ul>
      <DiceRoller encounterId={encounter.id} />
    </div>
  );
}
