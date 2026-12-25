import { push } from "../../lib/push";

type Match = { utcDate: string; status: string; homeTeam: { name: string }; awayTeam: { name: string } };

export default async () => {
  const day = (ms: number) => new Date(Date.now() + ms).toISOString().slice(0, 10);
  const r = await fetch(`https://api.football-data.org/v4/teams/86/matches?dateFrom=${day(0)}&dateTo=${day(2 * 86400e3)}`,
    { headers: { "X-Auth-Token": process.env.FOOTBALL_TOKEN! } });
  if (!r.ok) throw new Error(`Fixtures request failed: ${r.status}`);
  const { matches } = (await r.json()) as { matches: Match[] };
  // Runs every minute, so exactly one run sees 10 minutes to go.
  const m = matches.find(x => x.status === "TIMED" && Math.round((Date.parse(x.utcDate) - Date.now()) / 60e3) === 10);
  if (m) await push("Hala Madrid 🤍 Real Madrid is playing today!", `${m.homeTeam.name} v ${m.awayTeam.name}`);
};

export const config = { schedule: "* * * * *" };
