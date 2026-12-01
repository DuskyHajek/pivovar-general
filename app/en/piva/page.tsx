import { SiteFrame } from "@/components/SiteFrame";
import { BeersView } from "@/components/views/BeerViews";
import { routeCopy } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/site";

const copy = routeCopy["/piva"];

export const metadata = pageMetadata("en", "/piva", t(copy.title, "en"), t(copy.description, "en"));

export default function Page() {
  return (
    <SiteFrame locale="en" path="/piva">
      <BeersView locale="en" />
    </SiteFrame>
  );
}
