import type { ComponentType } from "react";
import type { Locale } from "@/i18n/config";
import { Attendance } from "./Attendance";
import { Marketplace } from "./Marketplace";
import { MeetScribe } from "./MeetScribe";
import { TiHub } from "./TiHub";
import { ToPlanner } from "./ToPlanner";
import { ToWork } from "./ToWork";

/** Each project's drawing, by slug. A project without one still gets its mat and its name. */
export const drawings: Record<string, ComponentType<{ locale: Locale }>> = {
  "to-work": ToWork,
  "to-planner": ToPlanner,
  "ti-hub": TiHub,
  attendance: Attendance,
  marketplace: Marketplace,
  meetscribe: MeetScribe,
};
