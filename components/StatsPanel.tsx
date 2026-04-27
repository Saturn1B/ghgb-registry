type StatsPanelProps = {
  total: number;
  creatorCount: number;
  ownedCount: number;
  missingCount: number;
  wantedCount: number;
  progress: number;
};

export function StatsPanel({
  total,
  creatorCount,
  ownedCount,
  missingCount,
  wantedCount,
  progress,
}: StatsPanelProps) {
  const stats = [
    ["Creators", creatorCount],
    ["Cards total", total],
    ["Owned", ownedCount],
    ["Missing", missingCount],
    ["Wanted", wantedCount],
    ["Progress", `${progress}%`],
  ];

  return (
    <div className="grid gap-3 rounded-[1.5rem] border border-zinc-800 bg-zinc-950/80 p-4 shadow-xl shadow-black/20 md:grid-cols-6">
      {stats.map(([label, value]) => (
        <div key={label} className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-4">
          <p className="text-2xl font-black">{value}</p>
          <p className="text-sm text-zinc-400">{label}</p>
        </div>
      ))}
    </div>
  );
}