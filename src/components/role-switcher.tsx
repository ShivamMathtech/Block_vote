"use client";
import { Role, useSession } from "../store/session";
import { Button } from "./ui/button";

export function RoleSwitcher() {
  const role = useSession((s) => s.role);
  const setRole = useSession((s) => s.setRole);
  const roles: Role[] = ["public", "voter", "party", "admin"];
  return (
    <div className="flex items-center gap-1 rounded-full border border-[--color-border] bg-white p-1 shadow-sm">
      {roles.map((r) => (
        <Button
          key={r}
          variant={role === r ? "tonal" : "text"}
          size="sm"
          onClick={() => setRole(r)}
          aria-label={`Switch to ${r}`}
          className="rounded-full"
        >
          {r}
        </Button>
      ))}
    </div>
  );
}
