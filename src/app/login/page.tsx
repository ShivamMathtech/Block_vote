"use client";
import { useState } from "react";
import { useSession } from "../../store/session";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";

export default function LoginPage() {
  const setRole = useSession((s) => s.setRole);
  const [code, setCode] = useState("");
  const login = () => {
    // Simple MFA simulation: accept "000000" or any 6-digit string
    if (code.trim().length === 6) {
      setRole("admin");
      alert("MFA passed. Role elevated to Admin.");
    } else {
      alert("Enter a 6-digit MFA code.");
    }
  };
  return (
    <Card>
      <CardHeader>
        <CardTitle>Admin Gateway</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="text-sm text-zinc-600">
            Enter your simulated MFA code to access the ECI Console.
          </div>
          <Input
            placeholder="Enter 6-digit code"
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <Button onClick={login}>Verify</Button>
        </div>
      </CardContent>
    </Card>
  );
}
