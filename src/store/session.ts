import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Role = "admin" | "voter" | "party" | "public";

export type ElectionStatus = "registering" | "live" | "sealed";

type SessionState = {
  role: Role;
  voterId?: string;
  walletAddress?: string;
  electionStatus: ElectionStatus;
  setRole: (role: Role) => void;
  setVoterId: (id?: string) => void;
  setWalletAddress: (addr?: string) => void;
  setElectionStatus: (s: ElectionStatus) => void;
};

export const useSession = create<SessionState>()(
  persist(
    (set) => ({
      role: "public",
      voterId: undefined,
      walletAddress: undefined,
      electionStatus: "registering",
      setRole: (role) => set({ role }),
      setVoterId: (voterId) => set({ voterId }),
      setWalletAddress: (walletAddress) => set({ walletAddress }),
      setElectionStatus: (electionStatus) => set({ electionStatus }),
    }),
    { name: "blockvote-session" },
  ),
);

export function hasAccess(role: Role, allowed: Role[]) {
  return allowed.includes(role);
}
