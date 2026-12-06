import { ProjectMetaData } from "@/types/content";
import Content from "./content.mdx";
import { Project } from "@/components/Project";
import Today from "./today.png";

export const metadata: ProjectMetaData = {
  title: "Woodshed",
  image: Today,
  date: new Date("2026-09-05T12:00:00.000+08:00"),
  description:
    "A piano practice companion that teaches a piece chunk by chunk and plans each day around the last lesson.",
};

export default function Page() {
  return (
    <Project title={metadata.title} date={metadata.date}>
      <Content />
    </Project>
  );
}
