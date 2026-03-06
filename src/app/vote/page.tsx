"use client";
import { useEffect, useRef, useState } from "react";
import { RBACGuard } from "../../components/rbac-guard";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { useLedger, PartyId } from "../../store/ledger";
import { useSession } from "../../store/session";

async function sha256Hex(data: Uint8ClampedArray) {
  const buf = await crypto.subtle.digest("SHA-256", data);
  const hex = Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return hex;
}

export default function VotePage() {
  const electionStatus = useSession((s) => s.electionStatus);
  const voterId = useSession((s) => s.voterId);
  const cast = useLedger((s) => s.castVote);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [verified, setVerified] = useState(false);
  const [tx, setTx] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
      } catch {
        setError("Camera unavailable");
      }
    })();
    return () => {
      const v = videoRef.current;
      const s = v?.srcObject as MediaStream | undefined;
      s?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const livenessCheck = async () => {
    const target = localStorage.getItem("biometricSig");
    if (!target) {
      setError("No enrollment found. Please register first.");
      return;
    }
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const current = await sha256Hex(image.data);
    // Simulate tolerance by comparing prefix to reduce brittleness
    const ok = current.slice(0, 12) === target.slice(0, 12);
    setVerified(ok);
    setError(ok ? null : "Biometric mismatch");
  };

  const submit = (partyId: PartyId) => {
    if (!voterId) {
      setError("Missing Voter ID");
      return;
    }
    try {
      const { txId } = cast(voterId, partyId);
      setTx(txId);
      alert(`TX Committed: ${txId}`);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Unknown error");
    }
  };

  return (
    <RBACGuard allow={["voter"]}>
      <Card>
        <CardHeader>
          <CardTitle>Secure Ballot</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="text-sm">
            Status: <b>{electionStatus}</b>
          </div>
          {electionStatus !== "live" && (
            <div className="text-sm text-zinc-600">
              Voting disabled. Ledger not live.
            </div>
          )}
          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <video ref={videoRef} className="w-full rounded-md border" />
              <canvas ref={canvasRef} className="hidden" />
              <div className="mt-2 flex gap-2">
                <Button onClick={livenessCheck}>Run Liveness Check</Button>
                <span className="text-sm">
                  {verified ? "Verified ✅" : "Not verified"}
                </span>
              </div>
              {error && <div className="text-sm text-red-600">{error}</div>}
              {tx && <div className="text-xs text-zinc-600">Last TX: {tx}</div>}
            </div>
            <div className="space-y-2">
              <div className="text-sm font-medium">Choose your candidate</div>
              <div className="grid grid-cols-3 gap-2">
                {(["party-a", "party-b", "party-c"] as PartyId[]).map((p) => (
                  <Button
                    key={p}
                    disabled={!verified || electionStatus !== "live"}
                    onClick={() => submit(p)}
                  >
                    {p}
                  </Button>
                ))}
              </div>
              <div className="text-xs text-zinc-600">
                Last-Vote-Wins is enabled until ledger is sealed.
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </RBACGuard>
  );
}
