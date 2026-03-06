import { create } from "zustand";
import { persist } from "zustand/middleware";

export type NodeName =
  | "Supreme Court"
  | "Election Commission"
  | "National University"
  | "Cybersecurity Agency";

export type NodeStatus = "pending" | "approved" | "rejected";

type ConsensusState = {
  statuses: Record<NodeName, NodeStatus>;
  setStatus: (node: NodeName, status: NodeStatus) => void;
};

const initial: Record<NodeName, NodeStatus> = {
  "Supreme Court": "pending",
  "Election Commission": "pending",
  "National University": "pending",
  "Cybersecurity Agency": "pending",
};

export const useConsensus = create<ConsensusState>()(
  persist(
    (set) => ({
      statuses: initial,
      setStatus: (node, status) =>
        set((s) => ({ statuses: { ...s.statuses, [node]: status } })),
    }),
    { name: "blockvote-consensus" }
  )
);
