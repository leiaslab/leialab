"use client";

import { useSyncExternalStore } from "react";

type Connection = EventTarget & { saveData?: boolean };
const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
  const media = window.matchMedia(motionQuery);
  const connection = (navigator as Navigator & { connection?: Connection }).connection;
  media.addEventListener("change", callback);
  connection?.addEventListener("change", callback);
  return () => {
    media.removeEventListener("change", callback);
    connection?.removeEventListener("change", callback);
  };
}
function snapshot() {
  return window.matchMedia(motionQuery).matches || Boolean((navigator as Navigator & { connection?: Connection }).connection?.saveData);
}

export function useStaticExperience() {
  return useSyncExternalStore(subscribe, snapshot, () => true);
}
