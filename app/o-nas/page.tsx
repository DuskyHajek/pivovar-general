import { SiteFrame } from "@/components/SiteFrame";
import { AboutView } from "@/components/views/StoryViews";
import { routeCopy } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/site";

const copy = routeCopy["/o-nas"];

export const metadata = pageMetadata("sk", "/o-nas", t(copy.title, "sk"), t(copy.description, "sk"), "/media/vycap.webp");

export default function Page() {
  return (
    <SiteFrame locale="sk" path="/o-nas">
      <AboutView locale="sk" />
    </SiteFrame>
  );
}
