import { ProjectMetaData } from "@/types/content";
import Content from "./content.mdx";
import { Project } from "@/components/Project";
import Screenshot from "./woodshed.png";

export const metadata: ProjectMetaData = {
  title: "Woodshed",
  image: Screenshot,
  date: new Date("2026-09-05T12:00:00.000+08:00"),
  highlight: true,
  description:
    "A piano practice companion: play along on a MIDI keyboard and get note-by-note feedback on the sheet music.",
};

export default function Page() {
  return (
    <Project title={metadata.title} date={metadata.date}>
      <Content />
    </Project>
  );
}
