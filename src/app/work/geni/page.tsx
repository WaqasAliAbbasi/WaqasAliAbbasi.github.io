import { ProjectMetaData } from "@/types/content";
import Content from "./content.mdx";
import { Project } from "@/components/Project";
import Cover from "./cover.png";

export const metadata: ProjectMetaData = {
  title: "geni",
  image: Cover,
  date: new Date("2022-01-10T12:00:00.000+08:00"),
  description:
    "Open-source contributions to geni, a Clojure dataframe library on Apache Spark.",
};

export default function Page() {
  return (
    <Project title={metadata.title} date={metadata.date}>
      <Content />
    </Project>
  );
}
