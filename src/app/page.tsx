"use client";
import Link from "next/link";
import { useSession } from "../store/session";
import { useConsensus } from "../store/consensus";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { ConsensusGrid } from "../components/consensus-grid";

export default function Home() {
  const electionStatus = useSession((s) => s.electionStatus);
  const statuses = useConsensus((s) => s.statuses);
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>System Testing Matrix</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <Link href="/login" className="text-blue-700 underline">
              Admin Login
            </Link>
            <span>RBAC</span>
            <Link href="/register" className="text-blue-700 underline">
              Biometric Enrollment
            </Link>
            <span>FaceID mock</span>
            <Link href="/vote" className="text-blue-700 underline">
              Secure Ballot
            </Link>
            <span>Revoting enabled</span>
            <Link href="/results" className="text-blue-700 underline">
              Public Results
            </Link>
            <span>Exit Polls + Decryption</span>
            <Link href="/keys" className="text-blue-700 underline">
              Cryptographic Keys
            </Link>
            <span>ECC-384</span>
          </div>
          <div className="mt-4 text-sm">
            <div>
              Election Status: <b>{electionStatus}</b>
            </div>
            <div className="mt-2">
              Nodes certified:{" "}
              {Object.values(statuses).filter((s) => s === "approved").length}/4
            </div>
          </div>
        </CardContent>
      </Card>
      <ConsensusGrid />
    </div>
  );
}
