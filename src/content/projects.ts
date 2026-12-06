import { metadata as HubMetaData } from "@/app/work/hub/page";
import { metadata as LifeMetaData } from "@/app/work/life/page";
import { metadata as MailboxMetaData } from "@/app/work/mailbox/page";
import { metadata as StudentBaseMetaData } from "@/app/work/studentbase/page";
import { metadata as WoodshedMetaData } from "@/app/work/woodshed/page";
import { ProjectMetaData } from "@/types/content";

export const projects: Array<{ slug: string; metadata: ProjectMetaData }> = [
  { slug: "hub", metadata: HubMetaData },
  { slug: "life", metadata: LifeMetaData },
  { slug: "mailbox", metadata: MailboxMetaData },
  { slug: "studentbase", metadata: StudentBaseMetaData },
  { slug: "woodshed", metadata: WoodshedMetaData },
].sort((a, b) => b.metadata.date.getTime() - a.metadata.date.getTime());
