import {
  BadgeCheck,
  Building2,
  ClipboardList,
  Eye,
  FileCode2,
  Handshake,
  Hospital,
  Hourglass,
  IdCard,
  LifeBuoy,
  Receipt,
  RotateCcw,
  Stethoscope,
  Users,
  Workflow,
  Layers,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";
import { createElement } from "react";

/**
 * Content files refer to icons by these semantic names, so content stays
 * free of component imports. Icons: Lucide (ISC licence).
 */
const icons = {
  billing: Receipt,
  coding: FileCode2,
  credentialing: BadgeCheck,
  denials: RotateCcw,
  receivables: Hourglass,
  eligibility: IdCard,
  support: LifeBuoy,
  practitioner: Stethoscope,
  clinic: Building2,
  team: Users,
  organization: Hospital,
  clarity: Eye,
  process: Workflow,
  partnership: Handshake,
  flexible: Layers,
  checklist: ClipboardList,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

/** Renders a content icon by semantic name. */
export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  return createElement(icons[name], props);
}
