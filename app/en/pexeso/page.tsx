import { PexesoGame } from "@/components/PexesoGame";
import { SiteFrame } from "@/components/SiteFrame";
import { routeCopy } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/site";

const copy = routeCopy["/pexeso"];

export const metadata = pageMetadata("en", "/pexeso", t(copy.title, "en"), t(copy.description, "en"));

export default function Page() {
  return (
    <SiteFrame locale="en" path="/pexeso">
      <PexesoGame locale="en" />
    </SiteFrame>
  );
}
