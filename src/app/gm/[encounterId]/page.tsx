"use client";

import { use, useEffect, useRef, useState } from "react";
import type { Encounter } from "@/types/combat";
import { generateId } from "@/lib/id";
import { getSocket } from "@/lib/socket";
import AddCombatantForm from "@/components/AddCombatantForm";
import CombatantList from "@/components/CombatantList";
import TurnControls from "@/components/TurnControls";
import DiceRoller from "@/components/DiceRoller";

function clampHp(value: number, maxHp: number): number {
  return Math.max(0, Math.min(maxHp, value));
}

export default function GmPage({
  params,
}: {
  params: Promise<{ encounterId: string }>;
}) {
  const { encounterId } = use(params);

  const [encounter, setEncounter] = useState<Encounter>({
    id: encounterId,
    combatants: [],
    round: 1,
    activeIndex: 0,
  });

  // Join this encounter's room and adopt any state the server already has
  // for it (e.g. the GM refreshed mid-fight, or a player got here first).
  // Also rejoin on every reconnect (dropped wifi, laptop sleep, the Fly
  // machine cold-starting) — Socket.io reconnects the transport
  // automatically, but room membership doesn't survive a reconnect unless
  // we explicitly rejoin.
  useEffect(() => {
    const socket = getSocket();

    function joinRoom() {
      socket.emit("encounter:join", encounterId);
    }
    if (socket.connected) {
      joinRoom();
    }
    socket.on("connect", joinRoom);

    function handleState(state: Encounter) {
      setEncounter(state);
    }
    socket.on("encounter:state", handleState);

    return () => {
      socket.off("connect", joinRoom);
      socket.off("encounter:state", handleState);
    };
  }, [encounterId]);

  // Every local change is the new source of truth: broadcast it so players
  // (and the server's in-memory copy) stay in sync. Skip the very first run
  // (mount) so this can't race the join-restore above and clobber the
  // server's real state with the fresh default before the restore arrives.
  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    getSocket().emit("encounter:update", encounter);
  }, [encounter]);

  function addCombatant(input: {
    name: string;
    initiative: number;
    maxHp: number;
    isPlayer: boolean;
  }) {
    setEncounter((prev) => {
      const combatants = [
        ...prev.combatants,
        {
          id: generateId(),
          name: input.name,
          initiative: input.initiative,
          maxHp: input.maxHp,
          currentHp: input.maxHp,
          isPlayer: input.isPlayer,
          conditions: [],
        },
      ].sort((a, b) => b.initiative - a.initiative);

      return { ...prev, combatants };
    });
  }

  function nextTurn() {
    setEncounter((prev) => {
      const nextIndex = prev.activeIndex + 1;
      if (nextIndex >= prev.combatants.length) {
        return { ...prev, activeIndex: 0, round: prev.round + 1 };
      }
      return { ...prev, activeIndex: nextIndex };
    });
  }

  function adjustHp(id: string, delta: number) {
    setEncounter((prev) => ({
      ...prev,
      combatants: prev.combatants.map((c) =>
        c.id === id ? { ...c, currentHp: clampHp(c.currentHp + delta, c.maxHp) } : c,
      ),
    }));
  }

  function setHp(id: string, value: number) {
    setEncounter((prev) => ({
      ...prev,
      combatants: prev.combatants.map((c) =>
        c.id === id ? { ...c, currentHp: clampHp(value, c.maxHp) } : c,
      ),
    }));
  }

  function addCondition(id: string, condition: string) {
    setEncounter((prev) => ({
      ...prev,
      combatants: prev.combatants.map((c) =>
        c.id === id && !c.conditions.includes(condition)
          ? { ...c, conditions: [...c.conditions, condition] }
          : c,
      ),
    }));
  }

  function removeCondition(id: string, condition: string) {
    setEncounter((prev) => ({
      ...prev,
      combatants: prev.combatants.map((c) =>
        c.id === id
          ? { ...c, conditions: c.conditions.filter((cnd) => cnd !== condition) }
          : c,
      ),
    }));
  }

  const activeName = encounter.combatants[encounter.activeIndex]?.name;
  const playerLink = `/play/${encounter.id}`;

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 p-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-zinc-900">GM View — {encounter.id}</h1>
        <span className="text-sm text-zinc-400">Player link: {playerLink}</span>
      </div>

      <TurnControls round={encounter.round} activeName={activeName} onNextTurn={nextTurn} />
      <DiceRoller encounterId={encounter.id} />

      <AddCombatantForm onAdd={addCombatant} />

      <CombatantList
        combatants={encounter.combatants}
        activeIndex={encounter.activeIndex}
        onAdjustHp={adjustHp}
        onSetHp={setHp}
        onAddCondition={addCondition}
        onRemoveCondition={removeCondition}
      />
    </div>
  );
}
