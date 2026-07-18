"use client";

import { useRouter } from "next/navigation";
import { generateRoomCode } from "@/lib/id";

export default function Home() {
  const router = useRouter();

  function createEncounter() {
    const encounterId = generateRoomCode();
    router.push(`/gm/${encounterId}`);
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-zinc-50 font-sans">
      <h1 className="text-2xl font-semibold text-zinc-900">D&D Combat Tracker</h1>
      <button
        onClick={createEncounter}
        className="rounded-full bg-zinc-900 px-6 py-3 text-white hover:bg-zinc-700"
      >
        Create Encounter
      </button>
    </div>
  );
}
