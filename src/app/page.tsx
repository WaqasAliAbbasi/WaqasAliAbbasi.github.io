import { Panel } from "@/components/Panel";
import { Divider } from "@/components/Divider";

import BriefcaseIcon from "@heroicons/react/24/solid/BriefcaseIcon";
import CodeBracketIcon from "@heroicons/react/24/solid/CodeBracketIcon";

import { EmailLink } from "@/components/EmailLink";
import { SocialLink } from "@/components/SocialLink";
import React from "react";
import { Metadata } from "next";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Home | Waqas Ali",
  description: SITE_DESCRIPTION,
  openGraph: {
    title: "Home | Waqas Ali",
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    siteName: "Waqas Ali",
    locale: "en_US",
    type: "website",
  },
};

export default function Page() {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm leading-relaxed">
        I&apos;m a software engineer working on distributed data infrastructure,
        mostly in Rust and on Kubernetes. I also work on developer experience:
        the tools and workflows other engineers build with.
      </p>
      <Divider />
      <Panel
        subheading="Currently"
        heading="Qube Research & Technologies"
        subtitle="Software Engineer, Tech Lead"
      />
      <Divider />
      <Panel
        subheading="Alma Mater"
        heading="University of Hong Kong"
        subtitle="Class of 2020"
      />
      <Divider />
      <section>
        <h1 className="font-semibold">Get In Touch</h1>
        <div className="mt-1 flex flex-row flex-wrap gap-x-6 gap-y-2 justify-between">
          <EmailLink text="Email" />
          <SocialLink
            icon={BriefcaseIcon}
            text="LinkedIn"
            url="https://linkedin.com/in/waqasaliabbasi"
          />
          <SocialLink
            icon={CodeBracketIcon}
            text="GitHub"
            url="https://github.com/WaqasAliAbbasi"
          />
        </div>
      </section>
    </div>
  );
}
