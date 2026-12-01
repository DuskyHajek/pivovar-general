import { SiteFrame } from "@/components/SiteFrame";
import { BeersView } from "@/components/views/BeerViews";
import { routeCopy } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/site";

const copy = routeCopy["/piva"];

export const metadata = pageMetadata("sk", "/piva", t(copy.title, "sk"), t(copy.description, "sk"));

export default function Page() {
  return (
    <SiteFrame locale="sk" path="/piva">
      <BeersView locale="sk" />
    </SiteFrame>
  );
}
