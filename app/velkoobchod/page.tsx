import { SiteFrame } from "@/components/SiteFrame";
import { WholesaleView } from "@/components/views/StoryViews";
import { routeCopy } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/site";

const copy = routeCopy["/velkoobchod"];

export const metadata = pageMetadata("sk", "/velkoobchod", t(copy.title, "sk"), t(copy.description, "sk"), "/media/keg-hero.webp");

export default function Page() {
  return (
    <SiteFrame locale="sk" path="/velkoobchod">
      <WholesaleView locale="sk" />
    </SiteFrame>
  );
}
