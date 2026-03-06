import { useConsensus, NodeName, NodeStatus } from "../store/consensus";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Check, X, Clock } from "lucide-react";

const nodes: NodeName[] = [
  "Supreme Court",
  "Election Commission",
  "National University",
  "Cybersecurity Agency",
];

function StatusBadge({ status }: { status: NodeStatus }) {
  const colors =
    status === "approved"
      ? "bg-emerald-600/15 text-emerald-700 border-emerald-600/30"
      : status === "rejected"
        ? "bg-rose-600/15 text-rose-700 border-rose-600/30"
        : "bg-amber-600/15 text-amber-700 border-amber-600/30";
  const Icon =
    status === "approved" ? Check : status === "rejected" ? X : Clock;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs ${colors}`}
    >
      <Icon className="h-3.5 w-3.5" />
      {status}
    </span>
  );
}

export function ConsensusGrid({ editable = false }: { editable?: boolean }) {
  const statuses = useConsensus((s) => s.statuses);
  const setStatus = useConsensus((s) => s.setStatus);
  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle>Institutional Consensus</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {nodes.map((node) => (
            <div
              key={node}
              className="flex items-center justify-between rounded-lg border p-3 shadow-sm transition hover:shadow dark:border-zinc-800"
            >
              <div>
                <div className="font-medium tracking-tight">{node}</div>
                <div className="text-xs text-zinc-600">
                  {editable
                    ? "Set certification status"
                    : "Certification status"}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={statuses[node]} />
                {editable && (
                  <div className="hidden gap-1 sm:flex">
                    <Button
                      size="sm"
                      variant="outlined"
                      onClick={() => setStatus(node, "approved")}
                    >
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="outlined"
                      onClick={() => setStatus(node, "rejected")}
                    >
                      Reject
                    </Button>
                    <Button
                      size="sm"
                      variant="outlined"
                      onClick={() => setStatus(node, "pending")}
                    >
                      Reset
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
