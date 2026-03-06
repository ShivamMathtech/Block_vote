"use client";
import { useSession } from "../../store/session";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { RBACGuard } from "../../components/rbac-guard";
import { ConsensusGrid } from "../../components/consensus-grid";

export default function AdminConsole() {
  const electionStatus = useSession((s) => s.electionStatus);
  const setElectionStatus = useSession((s) => s.setElectionStatus);
  return (
    <RBACGuard allow={["admin"]}>
      <div className="grid gap-4">
        <Card>
          <CardHeader>
            <CardTitle>ECI Authority Console</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="text-sm">
              Ledger State: <b>{electionStatus}</b>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => setElectionStatus("registering")}>
                Set Registering
              </Button>
              <Button onClick={() => setElectionStatus("live")}>Set Live</Button>
              <Button onClick={() => setElectionStatus("sealed")}>Seal Ledger</Button>
            </div>
          </CardContent>
        </Card>
        <ConsensusGrid editable />
      </div>
    </RBACGuard>
  );
}
