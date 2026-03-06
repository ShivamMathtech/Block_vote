'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "../store/session";

type Item = { href: string; label: string };

function itemsForRole(role: string): Item[] {
  if (role === "admin") {
    return [
      { href: "/admin", label: "Admin" },
      { href: "/admin/audit", label: "Audit" },
      { href: "/results", label: "Results" },
      { href: "/anomalies", label: "Anomalies" },
    ];
  }
  if (role === "party") {
    return [
      { href: "/party", label: "Party" },
      { href: "/results", label: "Results" },
    ];
  }
  if (role === "voter") {
    return [
      { href: "/register", label: "Register" },
      { href: "/vote", label: "Vote" },
      { href: "/results", label: "Results" },
      { href: "/keys", label: "Keys" },
    ];
  }
  return [
    { href: "/register", label: "Register" },
    { href: "/login", label: "Admin Login" },
    { href: "/results", label: "Results" },
  ];
}

export function RoleNav() {
  const role = useSession((s) => s.role);
  const pathname = usePathname();
  const items = itemsForRole(role);
  return (
    <nav className="flex items-center gap-2 rounded-full border border-[--color-border] bg-white px-2 py-1 shadow-sm">
      {items.map((it) => {
        const active = pathname === it.href;
        return (
          <Link
            key={it.href}
            href={it.href}
            className={[
              "rounded-full px-3 py-1 text-sm transition",
              active
                ? "bg-[--md-primary-container] text-[--md-on-primary-container] shadow"
                : "text-[--color-foreground] hover:bg-[--color-muted]",
            ].join(" ")}
          >
            {it.label}
          </Link>
        );
      })}
    </nav>
  );
}
