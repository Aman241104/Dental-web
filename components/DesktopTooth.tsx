"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

const Tooth3D = dynamic(() => import("./Tooth3D"), { ssr: false });
const QUERY = "(min-width: 768px)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

export default function DesktopTooth(props: { scale?: number; speed?: number }) {
  const desktop = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
  return desktop ? <Tooth3D {...props} /> : null;
}
