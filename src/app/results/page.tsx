"use client";
import { useEffect, useState } from "react";
import { useSession } from "../../store/session";
import { useLedger } from "../../store/ledger";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { ConsensusGrid } from "../../components/consensus-grid";

type Trend = { a: number; b: number; c: number };

export default function ResultsPage() {
  const electionStatus = useSession((s) => s.electionStatus);
  const tallies = useLedger((s) => s.tallies);
  const [trend, setTrend] = useState<Trend>({ a: 0, b: 0, c: 0 });

  useEffect(() => {
    const id = setInterval(() => {
      setTrend((t) => ({
        a: Math.max(0, t.a + Math.round(Math.random() * 3 - 1)),
        b: Math.max(0, t.b + Math.round(Math.random() * 3 - 1)),
        c: Math.max(0, t.c + Math.round(Math.random() * 3 - 1)),
      }));
    }, 1500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Public Results Hub</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="text-sm">
            Election Status: <b>{electionStatus}</b>
          </div>
          {electionStatus !== "sealed" ? (
            <div className="space-y-2">
              <div className="text-sm text-zinc-600">
                Official tally is cryptographically hidden while polls are active.
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded border p-2 dark:border-zinc-800">
                  <div className="text-xs">Exit Trend A</div>
                  <div className="text-2xl">{trend.a}</div>
                </div>
                <div className="rounded border p-2 dark:border-zinc-800">
                  <div className="text-xs">Exit Trend B</div>
                  <div className="text-2xl">{trend.b}</div>
                </div>
                <div className="rounded border p-2 dark:border-zinc-800">
                  <div className="text-xs">Exit Trend C</div>
                  <div className="text-2xl">{trend.c}</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2 text-center">
              {Object.entries(tallies).map(([party, count]) => (
                <div key={party} className="rounded border p-2 dark:border-zinc-800">
                  <div className="text-xs">Official {party.toUpperCase()}</div>
                  <div className="text-2xl">{count}</div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
      <ConsensusGrid />
    </div>
  );
}
