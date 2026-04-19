import type { CharacterStatus } from "../../modules/characters/types";

const statusStyles: Record<CharacterStatus, string> = {
  Alive: "bg-green-500/20 text-green-400 border border-green-500/30",
  Dead: "bg-red-500/20 text-red-400 border border-red-500/30",
  unknown: "bg-gray-500/20 text-gray-400 border border-gray-500/30",
};

const statusDot: Record<CharacterStatus, string> = {
  Alive: "bg-green-400",
  Dead: "bg-red-400",
  unknown: "bg-gray-400",
};

interface BadgeProps {
  status: CharacterStatus;
}

export function Badge({ status }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyles[status]}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${statusDot[status]}`} />
      {status}
    </span>
  );
}