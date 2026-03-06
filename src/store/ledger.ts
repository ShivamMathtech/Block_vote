import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ElectionStatus } from "./session";

export type PartyId = "party-a" | "party-b" | "party-c";

type LedgerState = {
  votes: Record<string, { partyId: PartyId; ts: number }>;
  tallies: Record<PartyId, number>;
  electionStatus: ElectionStatus;
  setElectionStatus: (s: ElectionStatus) => void;
  castVote: (voterId: string, partyId: PartyId) => { txId: string };
};

function txId(input: string) {
  // Very light hash placeholder (not cryptographically secure).
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = Math.imul(31, h) + input.charCodeAt(i);
  }
  return "0x" + (h >>> 0).toString(16).padStart(8, "0");
}

const initialTallies: Record<PartyId, number> = {
  "party-a": 0,
  "party-b": 0,
  "party-c": 0,
};

export const useLedger = create<LedgerState>()(
  persist(
    (set, get) => ({
      votes: {},
      tallies: initialTallies,
      electionStatus: "registering",
      setElectionStatus: (electionStatus) => set({ electionStatus }),
      castVote: (voterId, partyId) => {
        const { votes, tallies, electionStatus } = get();
        if (electionStatus === "sealed") {
          throw new Error("Ledger sealed");
        }
        const now = Date.now();
        const prev = votes[voterId];
        const nextTallies = { ...tallies };
        if (prev) {
          nextTallies[prev.partyId] = Math.max(
            0,
            (nextTallies[prev.partyId] ?? 0) - 1
          );
        }
        nextTallies[partyId] = (nextTallies[partyId] ?? 0) + 1;
        const nextVotes = { ...votes, [voterId]: { partyId, ts: now } };
        set({ votes: nextVotes, tallies: nextTallies });
        return { txId: txId(voterId + partyId + now) };
      },
    }),
    { name: "blockvote-ledger" }
  )
);
