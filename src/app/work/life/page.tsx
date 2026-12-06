import { ProjectMetaData } from "@/types/content";
import Content from "./content.mdx";
import { Project } from "@/components/Project";
import Cover from "./cover.png";

export const metadata: ProjectMetaData = {
  title: "life",
  image: Cover,
  date: new Date("2026-10-18T12:00:00.000+08:00"),
  highlight: true,
  description:
    "My personal tools behind one MCP server and a small web app, with an e-ink dashboard by the front door.",
};

export default function Page() {
  return (
    <Project title={metadata.title} date={metadata.date}>
      <Content />
    </Project>
  );
}
