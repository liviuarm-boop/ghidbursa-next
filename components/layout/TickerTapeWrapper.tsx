"use client";

import dynamic from "next/dynamic";

const TickerTapeWidget = dynamic(
  () => import("./TickerTape").then((m) => ({ default: m.TickerTape })),
  { ssr: false }
);

export function TickerTapeWrapper() {
  return <TickerTapeWidget />;
}
