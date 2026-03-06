"use client";
import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Button } from "../../components/ui/button";

async function generateP384() {
  const keyPair = await crypto.subtle.generateKey(
    { name: "ECDSA", namedCurve: "P-384" },
    true,
    ["sign", "verify"],
  );
  const pub = await crypto.subtle.exportKey("jwk", keyPair.publicKey);
  const priv = await crypto.subtle.exportKey("jwk", keyPair.privateKey);
  return { publicJwk: pub, privateJwk: priv };
}

export default function KeysPage() {
  const [pub, setPub] = useState<JsonWebKey | null>(null);
  const [priv, setPriv] = useState<JsonWebKey | null>(null);
  const gen = async () => {
    const kp = await generateP384();
    setPub(kp.publicJwk);
    setPriv(kp.privateJwk);
  };
  return (
    <Card>
      <CardHeader>
        <CardTitle>Cryptographic Vault (ECC‑384)</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button onClick={gen}>Generate New Key Pair</Button>
        {pub && (
          <div className="space-y-2">
            <div className="text-sm font-medium">Public JWK</div>
            <pre className="overflow-auto rounded bg-zinc-50 p-2 text-xs dark:bg-zinc-900">
              {JSON.stringify(pub, null, 2)}
            </pre>
          </div>
        )}
        {priv && (
          <div className="space-y-2">
            <div className="text-sm font-medium">Private JWK</div>
            <pre className="overflow-auto rounded bg-zinc-50 p-2 text-xs dark:bg-zinc-900">
              {JSON.stringify(priv, null, 2)}
            </pre>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
