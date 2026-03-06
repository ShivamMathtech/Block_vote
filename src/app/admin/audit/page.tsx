"use client";
import { useLedger } from "../../../store/ledger";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";

function sha256Hex(str: string) {
  // Lightweight pseudo-hash for offline demo; replace with real hash server-side.
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(31, h) + str.charCodeAt(i);
  }
  return (h >>> 0).toString(16).padStart(8, "0");
}

export default function AuditLog() {
  const votes = useLedger((s) => s.votes);
  const entries = Object.entries(votes)
    .map(([voterId, { partyId, ts }]) => ({
      voterId,
      partyId,
      ts,
      sha: sha256Hex(`${voterId}:${partyId}:${ts}`),
    }))
    .sort((a, b) => a.ts - b.ts);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Immutable Transaction History</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-xs text-zinc-600">
          Each entry includes a content-derived SHA for verification (demo).
        </div>
        <div className="mt-3 space-y-2">
          {entries.length === 0 && (
            <div className="text-sm text-zinc-600">No transactions yet.</div>
          )}
          {entries.map((e) => (
            <div
              key={e.sha}
              className="rounded border p-2 text-sm dark:border-zinc-800"
            >
              <div>
                TX: <b>0x{e.sha}</b>
              </div>
              <div>Voter: {e.voterId}</div>
              <div>Party: {e.partyId}</div>
              <div>Time: {new Date(e.ts).toLocaleString()}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
