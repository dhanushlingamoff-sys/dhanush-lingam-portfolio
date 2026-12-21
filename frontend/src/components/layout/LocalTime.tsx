"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

const formatter = new Intl.DateTimeFormat("en-US", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
  timeZone: site.timeZone,
});

// The "external store" is the clock: re-read it every 15 seconds.
function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 15_000);
  return () => clearInterval(id);
}
const getTime = () => formatter.format(new Date());
const getServerTime = () => null; // unknown at build time → placeholder

/** Live local time in Dhanush's time zone. */
export function LocalTime() {
  const time = useSyncExternalStore(subscribe, getTime, getServerTime);
  return (
    <span>
      {(time ?? "--:-- --").toUpperCase()} {site.timeZoneLabel}
    </span>
  );
}
