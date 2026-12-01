import { SiteFrame } from "@/components/SiteFrame";
import { WholesaleView } from "@/components/views/StoryViews";
import { routeCopy } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/site";

const copy = routeCopy["/velkoobchod"];

export const metadata = pageMetadata("en", "/velkoobchod", t(copy.title, "en"), t(copy.description, "en"), "/media/keg-hero.webp");

export default function Page() {
  return (
    <SiteFrame locale="en" path="/velkoobchod">
      <WholesaleView locale="en" />
    </SiteFrame>
  );
}
