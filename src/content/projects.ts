import { metadata as HubMetaData } from "@/app/work/hub/page";
import { metadata as LifeMetaData } from "@/app/work/life/page";
import { metadata as MailboxMetaData } from "@/app/work/mailbox/page";
import { metadata as StudentBaseMetaData } from "@/app/work/studentbase/page";
import { metadata as WoodshedMetaData } from "@/app/work/woodshed/page";
import { ProjectMetaData } from "@/types/content";

/** Shown on /work in this order: the ones most worth a visitor's time first. */
export const projects: Array<{ slug: string; metadata: ProjectMetaData }> = [
  { slug: "hub", metadata: HubMetaData },
  { slug: "woodshed", metadata: WoodshedMetaData },
  { slug: "life", metadata: LifeMetaData },
  { slug: "mailbox", metadata: MailboxMetaData },
  { slug: "studentbase", metadata: StudentBaseMetaData },
];
