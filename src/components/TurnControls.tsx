export default function TurnControls({
  round,
  activeName,
  onNextTurn,
}: {
  round: number;
  activeName: string | undefined;
  onNextTurn: () => void;
}) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white p-4">
      <div>
        <div className="text-sm text-zinc-400">Round {round}</div>
        <div className="text-lg font-semibold text-zinc-900">
          {activeName ? `${activeName}'s turn` : "No combatants yet"}
        </div>
      </div>
      <button
        onClick={onNextTurn}
        disabled={!activeName}
        className="rounded bg-zinc-900 px-5 py-2 text-white hover:bg-zinc-700 disabled:opacity-40"
      >
        Next Turn
      </button>
    </div>
  );
}
