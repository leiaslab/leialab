import type { MutableRefObject } from "react";

export type DemoMode = "app" | "automation" | "ai";
export type SceneMotion = {
  progress: number;
  pointerX: number;
  pointerY: number;
  variant: DemoMode;
  invalidate?: () => void;
};
export type MotionRef = MutableRefObject<SceneMotion>;
