import { ReactNode } from "react";
import { Role, hasAccess, useSession } from "../store/session";

export function RBACGuard({
  allow,
  children,
  fallback,
}: {
  allow: Role[];
  children: ReactNode;
  fallback?: ReactNode;
}) {
  const role = useSession((s) => s.role);
  if (!hasAccess(role, allow)) {
    return (
      (fallback ?? (
        <div className="text-center text-sm text-zinc-600">
          Unauthorized: insufficient permissions
        </div>
      ))
    );
  }
  return <>{children}</>;
}
