import type { ComponentType } from "react";
import type { Locale } from "@/i18n/config";
import { Attendance } from "./Attendance";
import { Dnd } from "./Dnd";
import { Maintenance } from "./Maintenance";
import { Marketplace } from "./Marketplace";
import { MeetScribe } from "./MeetScribe";
import { PasswordVault } from "./PasswordVault";
import { PimsaWeb } from "./PimsaWeb";
import { TiHub } from "./TiHub";
import { ToPlanner } from "./ToPlanner";
import { ToWork } from "./ToWork";
import { Woodland } from "./Woodland";

/** Each project's drawing, by slug. A project without one still gets its mat and its name. */
export const drawings: Record<string, ComponentType<{ locale: Locale }>> = {
  "to-work": ToWork,
  "to-planner": ToPlanner,
  "ti-hub": TiHub,
  attendance: Attendance,
  maintenance: Maintenance,
  marketplace: Marketplace,
  "pimsa-web": PimsaWeb,
  meetscribe: MeetScribe,
  "password-vault": PasswordVault,
  "woodland-setup": Woodland,
  "dnd-companion": Dnd,
};
