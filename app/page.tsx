import { SiteFrame } from "@/components/SiteFrame";
import { HomeView } from "@/components/views/HomeView";
import { routeCopy } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/site";

const copy = routeCopy["/"];

export const metadata = pageMetadata("sk", "/", t(copy.title, "sk"), t(copy.description, "sk"));

export default function Page() {
  return (
    <SiteFrame locale="sk" path="/">
      <HomeView locale="sk" />
    </SiteFrame>
  );
}
