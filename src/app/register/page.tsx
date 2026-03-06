"use client";
import { useEffect, useRef, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { useSession } from "../../store/session";
import QRCode from "qrcode";

async function sha256Hex(data: Uint8ClampedArray) {
  const buf = await crypto.subtle.digest("SHA-256", data);
  const hex = Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return hex;
}

export default function RegisterPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const qrRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [sig, setSig] = useState<string | null>(null);
  const [voterId, setVoterId] = useState("");
  const setVoterIdState = useSession((s) => s.setVoterId);
  const setRole = useSession((s) => s.setRole);
  const setWallet = useSession((s) => s.setWalletAddress);
  const walletAddr = useSession((s) => s.walletAddress);

  useEffect(() => {
    (async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
          setReady(true);
        }
      } catch {
        setReady(false);
      }
    })();
    return () => {
      const v = videoRef.current;
      const s = v?.srcObject as MediaStream | undefined;
      s?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const capture = async () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const signature = await sha256Hex(image.data);
    localStorage.setItem("biometricSig", signature);
    setSig(signature);
  };

  const finalize = () => {
    if (!voterId || !sig) {
      alert("Capture your face and enter Voter ID");
      return;
    }
    setVoterIdState(voterId);
    const wallet =
      "0x" +
      Array.from(crypto.getRandomValues(new Uint8Array(20)))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    setWallet(wallet);
    if (qrRef.current) {
      QRCode.toCanvas(qrRef.current, wallet, { width: 200 });
    }
    setRole("voter");
    alert("Enrollment complete. Digital Voter ID issued.");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Biometric Enrollment</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <div className="text-sm text-zinc-600">
              Ensure proper lighting. This mock generates a salt-hashed
              signature of your capture for demo purposes.
            </div>
            <video ref={videoRef} className="w-full rounded-md border" />
            <canvas ref={canvasRef} className="hidden" />
            <Button onClick={capture} disabled={!ready}>
              Capture & Generate Signature
            </Button>
            {sig && (
              <div className="break-all rounded bg-zinc-50 p-2 text-xs dark:bg-zinc-900">
                Signature: {sig}
              </div>
            )}
          </div>
          <div className="space-y-3">
            <label className="text-sm">Voter ID</label>
            <Input
              placeholder="e.g., IN-000123"
              value={voterId}
              onChange={(e) => setVoterId(e.target.value)}
            />
            <Button onClick={finalize}>Issue Digital Voter ID</Button>
            {walletAddr && sig && (
              <div className="rounded border p-3 dark:border-zinc-800">
                <div className="font-medium">Digital Voter ID</div>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <div>
                    <div className="text-xs text-zinc-600">Voter</div>
                    <div>{voterId}</div>
                    <div className="mt-2 text-xs text-zinc-600">
                      Wallet Address
                    </div>
                    <div className="break-all">{walletAddr}</div>
                    <div className="mt-2 text-xs text-zinc-600">
                      Biometric Seal
                    </div>
                    <div className="break-all text-xs">{sig.slice(0, 24)}…</div>
                  </div>
                  <div className="flex items-center justify-center">
                    <canvas ref={qrRef} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
