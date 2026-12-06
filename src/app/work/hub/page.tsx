import { ProjectMetaData } from "@/types/content";
import Content from "./content.mdx";
import { Project } from "@/components/Project";
import Cover from "./cover.png";

export const metadata: ProjectMetaData = {
  title: "hub",
  image: Cover,
  date: new Date("2025-03-30T12:00:00.000+08:00"),
  highlight: true,
  description:
    "One NixOS server hosting all my side projects, with warden as the single passkey sign-in for them.",
};

export default function Page() {
  return (
    <Project title={metadata.title} date={metadata.date}>
      <Content />
    </Project>
  );
}
