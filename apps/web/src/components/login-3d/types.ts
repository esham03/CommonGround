export type ArrivalScenePhase =
  | "arrival"
  | "parking"
  | "reveal"
  | "interactive";

export const SCENE_DURATIONS = {
  ARRIVAL_END: 2.4,
  PARKING_END: 4.0,
  REVEAL_END: 5.8,
} as const;

export function getPhaseFromTime(elapsed: number): ArrivalScenePhase {
  if (elapsed < SCENE_DURATIONS.ARRIVAL_END) {
    return "arrival";
  }
  if (elapsed < SCENE_DURATIONS.PARKING_END) {
    return "parking";
  }
  if (elapsed < SCENE_DURATIONS.REVEAL_END) {
    return "reveal";
  }
  return "interactive";
}
