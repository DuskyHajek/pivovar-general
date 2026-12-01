import { SiteFrame } from "@/components/SiteFrame";
import { HomeView } from "@/components/views/HomeView";
import { routeCopy } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/site";

const copy = routeCopy["/"];

export const metadata = pageMetadata("en", "/", t(copy.title, "en"), t(copy.description, "en"));

export default function Page() {
  return (
    <SiteFrame locale="en" path="/">
      <HomeView locale="en" />
    </SiteFrame>
  );
}
