import { metadata as GeniMetaData } from "@/app/work/geni/page";
import { metadata as HubMetaData } from "@/app/work/hub/page";
import { metadata as LifeMetaData } from "@/app/work/life/page";
import { metadata as MailboxMetaData } from "@/app/work/mailbox/page";
import { metadata as WoodshedMetaData } from "@/app/work/woodshed/page";
import { ProjectMetaData } from "@/types/content";

/** Shown on /work newest first, sorted by date here so a new entry can go anywhere. */
export const projects: Array<{ slug: string; metadata: ProjectMetaData }> = [
  { slug: "geni", metadata: GeniMetaData },
  { slug: "hub", metadata: HubMetaData },
  { slug: "life", metadata: LifeMetaData },
  { slug: "mailbox", metadata: MailboxMetaData },
  { slug: "woodshed", metadata: WoodshedMetaData },
].sort((a, b) => b.metadata.date.getTime() - a.metadata.date.getTime());
