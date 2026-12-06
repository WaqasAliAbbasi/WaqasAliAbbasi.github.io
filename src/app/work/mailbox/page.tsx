import { ProjectMetaData } from "@/types/content";
import Content from "./content.mdx";
import { Project } from "@/components/Project";
import Cover from "./cover.png";

export const metadata: ProjectMetaData = {
  title: "mailbox",
  image: Cover,
  date: new Date("2026-12-02T12:00:00.000+08:00"),
  description:
    "An MCP server for my iCloud Mail. Claude can search, read and draft, but it can't send or delete.",
};

export default function Page() {
  return (
    <Project title={metadata.title} date={metadata.date}>
      <Content />
    </Project>
  );
}
