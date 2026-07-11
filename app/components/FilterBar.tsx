"use client";

type Props = {
  teams: string[];
  teamFilter: string;
  setTeamFilter: (t: string) => void;
};

export default function FilterBar({ teams, teamFilter, setTeamFilter }: Props) {
  return (
    <div className="flex items-center gap-3">
      <label className="text-sm">Filtrar:</label>
      <select className="border rounded px-3 py-2" value={teamFilter} onChange={(e) => setTeamFilter(e.target.value)}>
        {teams.map((t) => (
          <option key={t} value={t}>{t}</option>
        ))}
      </select>
    </div>
  );
}
