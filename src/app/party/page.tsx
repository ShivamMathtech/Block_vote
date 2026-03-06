"use client";
import { useLedger } from "../../store/ledger";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { RBACGuard } from "../../components/rbac-guard";

export default function PartyDashboard() {
  const tallies = useLedger((s) => s.tallies);
  return (
    <RBACGuard allow={["party", "admin"]}>
      <Card>
        <CardHeader>
          <CardTitle>Candidate Performance (Identity-Blind)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-2 text-sm">
            {Object.entries(tallies).map(([party, count]) => (
              <div
                key={party}
                className="rounded border p-3 text-center dark:border-zinc-800"
              >
                <div className="font-medium">{party}</div>
                <div className="text-2xl">{count}</div>
              </div>
            ))}
          </div>
          <div className="mt-2 text-xs text-zinc-600">
            No voter identifiers are exposed in this view.
          </div>
        </CardContent>
      </Card>
    </RBACGuard>
  );
}
