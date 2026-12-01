import { SiteFrame } from "@/components/SiteFrame";
import { AboutView } from "@/components/views/StoryViews";
import { routeCopy } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/site";

const copy = routeCopy["/o-nas"];

export const metadata = pageMetadata("en", "/o-nas", t(copy.title, "en"), t(copy.description, "en"), "/media/vycap.webp");

export default function Page() {
  return (
    <SiteFrame locale="en" path="/o-nas">
      <AboutView locale="en" />
    </SiteFrame>
  );
}
