"use client";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";

export default function AnomaliesPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Fraud Investigation (Genkit)</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="text-sm text-zinc-600">
          This panel will run anomaly detection on the ledger using Genkit AI and
          provide natural-language explanations of potential irregularities.
        </div>
        <div className="rounded border p-3 text-sm dark:border-zinc-800">
          Integration pending: add Genkit API keys and analysis pipeline.
        </div>
      </CardContent>
    </Card>
  );
}
