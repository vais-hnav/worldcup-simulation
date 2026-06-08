import type { Formation, FormationId, LineupSlot, Player, Position, SlotRole } from "./types";

function slot(id: string, label: string, role: SlotRole, x: number, y: number): LineupSlot {
  return { id, label, role, x, y };
}

export const formations: Record<FormationId, Formation> = {
  "4-3-3": {
    id: "4-3-3",
    name: "4-3-3",
    controlModifier: 1.02,
    balanceModifier: 1.04,
    description: "Wide forwards, three central midfielders, and a stable back four.",
    slots: [
      slot("gk", "GK", "GK", 50, 91),
      slot("lb", "LB", "DEF", 18, 72),
      slot("lcb", "LCB", "DEF", 38, 74),
      slot("rcb", "RCB", "DEF", 62, 74),
      slot("rb", "RB", "DEF", 82, 72),
      slot("lcm", "LCM", "MID", 32, 53),
      slot("cm", "CM", "MID", 50, 49),
      slot("rcm", "RCM", "MID", 68, 53),
      slot("lw", "LW", "FWD", 22, 25),
      slot("st", "ST", "FWD", 50, 20),
      slot("rw", "RW", "FWD", 78, 25),
    ],
  },
  "4-4-2": {
    id: "4-4-2",
    name: "4-4-2",
    controlModifier: 0.99,
    balanceModifier: 1.03,
    description: "Two forwards, four midfielders, reliable defensive shape.",
    slots: [
      slot("gk", "GK", "GK", 50, 91),
      slot("lb", "LB", "DEF", 18, 72),
      slot("lcb", "LCB", "DEF", 38, 74),
      slot("rcb", "RCB", "DEF", 62, 74),
      slot("rb", "RB", "DEF", 82, 72),
      slot("lm", "LM", "MID", 20, 51),
      slot("lcm", "LCM", "MID", 40, 52),
      slot("rcm", "RCM", "MID", 60, 52),
      slot("rm", "RM", "MID", 80, 51),
      slot("lst", "LST", "FWD", 40, 22),
      slot("rst", "RST", "FWD", 60, 22),
    ],
  },
  "4-2-3-1": {
    id: "4-2-3-1",
    name: "4-2-3-1",
    controlModifier: 1.05,
    balanceModifier: 1.02,
    description: "Double pivot, creator between lines, and high wide threats.",
    slots: [
      slot("gk", "GK", "GK", 50, 91),
      slot("lb", "LB", "DEF", 18, 72),
      slot("lcb", "LCB", "DEF", 38, 74),
      slot("rcb", "RCB", "DEF", 62, 74),
      slot("rb", "RB", "DEF", 82, 72),
      slot("lcdm", "LCDM", "MID", 40, 56),
      slot("rcdm", "RCDM", "MID", 60, 56),
      slot("lw", "LW", "FWD", 23, 34),
      slot("cam", "CAM", "MID", 50, 36),
      slot("rw", "RW", "FWD", 77, 34),
      slot("st", "ST", "FWD", 50, 18),
    ],
  },
  "3-5-2": {
    id: "3-5-2",
    name: "3-5-2",
    controlModifier: 1.07,
    balanceModifier: 0.97,
    description: "Wingback pressure and central overloads, with extra transition risk.",
    slots: [
      slot("gk", "GK", "GK", 50, 91),
      slot("lcb", "LCB", "DEF", 30, 73),
      slot("cb", "CB", "DEF", 50, 75),
      slot("rcb", "RCB", "DEF", 70, 73),
      slot("lwb", "LWB", "MID", 14, 51),
      slot("lcm", "LCM", "MID", 36, 52),
      slot("cm", "CM", "MID", 50, 48),
      slot("rcm", "RCM", "MID", 64, 52),
      slot("rwb", "RWB", "MID", 86, 51),
      slot("lst", "LST", "FWD", 41, 22),
      slot("rst", "RST", "FWD", 59, 22),
    ],
  },
  "5-3-2": {
    id: "5-3-2",
    name: "5-3-2",
    controlModifier: 0.96,
    balanceModifier: 1.05,
    description: "Deep wingbacks, a compact midfield three, and two strikers.",
    slots: [
      slot("gk", "GK", "GK", 50, 91),
      slot("lwb", "LWB", "DEF", 12, 71),
      slot("lcb", "LCB", "DEF", 32, 75),
      slot("cb", "CB", "DEF", 50, 76),
      slot("rcb", "RCB", "DEF", 68, 75),
      slot("rwb", "RWB", "DEF", 88, 71),
      slot("lcm", "LCM", "MID", 36, 52),
      slot("cm", "CM", "MID", 50, 49),
      slot("rcm", "RCM", "MID", 64, 52),
      slot("lst", "LST", "FWD", 41, 22),
      slot("rst", "RST", "FWD", 59, 22),
    ],
  },
  "4-2-4": {
    id: "4-2-4",
    name: "4-2-4",
    controlModifier: 0.92,
    balanceModifier: 0.96,
    description: "All-out attack with four forwards and a demanding double pivot.",
    slots: [
      slot("gk", "GK", "GK", 50, 91),
      slot("lb", "LB", "DEF", 18, 72),
      slot("lcb", "LCB", "DEF", 38, 74),
      slot("rcb", "RCB", "DEF", 62, 74),
      slot("rb", "RB", "DEF", 82, 72),
      slot("lcm", "LCM", "MID", 42, 53),
      slot("rcm", "RCM", "MID", 58, 53),
      slot("lw", "LW", "FWD", 18, 25),
      slot("lst", "LST", "FWD", 41, 20),
      slot("rst", "RST", "FWD", 59, 20),
      slot("rw", "RW", "FWD", 82, 25),
    ],
  },
};

export const formationIds = Object.keys(formations) as FormationId[];

export function getFormation(formationId: FormationId) {
  return formations[formationId];
}

export function getPositionRole(position: Position): SlotRole {
  if (position === "GK") {
    return "GK";
  }

  if (["CB", "LB", "RB", "WB"].includes(position)) {
    return "DEF";
  }

  if (["CDM", "CM", "CAM"].includes(position)) {
    return "MID";
  }

  return "FWD";
}

function slotLabelHints(label: string): Position[] {
  if (label.includes("GK")) return ["GK"];
  if (label.includes("CB")) return ["CB"];
  if (label.includes("LB") || label.includes("LWB")) return ["LB", "WB"];
  if (label.includes("RB") || label.includes("RWB")) return ["RB", "WB"];
  if (label.includes("CDM")) return ["CDM", "CM"];
  if (label.includes("CM")) return ["CM", "CDM", "CAM"];
  if (label.includes("CAM")) return ["CAM", "CM", "CF"];
  if (label.includes("LW") || label === "LM") return ["LW", "WB", "CAM"];
  if (label.includes("RW") || label === "RM") return ["RW", "WB", "CAM"];
  if (label.includes("ST")) return ["ST", "CF"];
  return [];
}

export interface PositionFit {
  canAssign: boolean;
  fit: number;
  reason: string;
}

export function getPositionFit(player: Player, slotItem: LineupSlot): PositionFit {
  const playerRoles = player.positions.map(getPositionRole);
  const exactHints = slotLabelHints(slotItem.label);

  if (slotItem.role === "GK") {
    return player.positions.includes("GK")
      ? { canAssign: true, fit: 1, reason: "Natural goalkeeper" }
      : { canAssign: false, fit: 0, reason: "Only goalkeepers can play GK" };
  }

  if (player.positions.includes("GK")) {
    return { canAssign: false, fit: 0, reason: "Goalkeepers cannot play outfield" };
  }

  if (player.positions.some((position) => exactHints.includes(position))) {
    return { canAssign: true, fit: 1, reason: "Natural fit" };
  }

  if (playerRoles.includes(slotItem.role)) {
    return { canAssign: true, fit: 0.96, reason: "Same unit fit" };
  }

  if (player.positions.includes("WB") && (slotItem.role === "DEF" || slotItem.role === "MID")) {
    return { canAssign: true, fit: 0.92, reason: "Wingback adaptation" };
  }

  if (
    (playerRoles.includes("MID") && slotItem.role === "FWD") ||
    (playerRoles.includes("FWD") && slotItem.role === "MID")
  ) {
    return { canAssign: true, fit: 0.86, reason: "Advanced role adaptation" };
  }

  if (
    (playerRoles.includes("DEF") && slotItem.role === "MID") ||
    (playerRoles.includes("MID") && slotItem.role === "DEF")
  ) {
    return { canAssign: true, fit: 0.82, reason: "Conservative role adaptation" };
  }

  return { canAssign: true, fit: 0.74, reason: "Emergency out-of-position pick" };
}

export function countSlotsByRole(formationId: FormationId) {
  return getFormation(formationId).slots.reduce<Record<SlotRole, number>>(
    (counts, current) => {
      counts[current.role] += 1;
      return counts;
    },
    { GK: 0, DEF: 0, MID: 0, FWD: 0 },
  );
}
