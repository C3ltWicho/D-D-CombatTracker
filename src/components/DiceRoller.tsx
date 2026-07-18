"use client";

import { useEffect, useState } from "react";
import { getSocket } from "@/lib/socket";
import type { DiceRoll } from "@/types/dice";

const DICE = [ 4, 6, 8, 10, 12, 20, 100];

export default function DiceRoller({ encounterId }: { encounterId: string }) {
    const [sides, setSides] = useState(20);
    const [rolls, setRolls] = useState<DiceRoll[]>([]);

    useEffect(() => {
        const socket = getSocket();

        function handleRolled(roll: DiceRoll) {
            setRolls((prev) => [roll, ...prev].slice(0,5));
        }

        socket.on("dice:rolled", handleRolled);
        return () => {
            socket.off("dice:rolled", handleRolled);
        };
    }, []);

    function roll() {
        getSocket().emit("dice:roll", { encounterId, sides });
    }

    return (
        <div className="flex flex-wrap items-center gap-3 rounded-lg border border-zinc-200 bg-white p-4">
            <select
                value={sides}
                onChange={(e) => setSides(Number(e.target.value))}
                className="rounded border border-zinc-300 px-2 py-1"
                >
                    {DICE.map((n) => (
                        <option key={n} value={n}>
                            d{n}
                        </option>
                    ))}
                </select>
                <button
                    onClick={roll}
                    className="rounded bg-zinc-900 px-4 py-1.5 text-sm text-white hover:bg-zinc-700"
                    >
                        Roll
                    </button>
                    <div className="flex flex-wrap gap-2 text-sm text-zinc-600">
                        {rolls.map((r) =>(
                            <span key={r.id} className="rounded-full bg-zinc-100 px-3 py-1">
                                d{r.sides}: {r.result}
                            </span>
                        ))}
                    </div>
                
        </div>
    );
}