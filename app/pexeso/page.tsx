import { PexesoGame } from "@/components/PexesoGame";
import { SiteFrame } from "@/components/SiteFrame";
import { routeCopy } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/site";

const copy = routeCopy["/pexeso"];

export const metadata = pageMetadata("sk", "/pexeso", t(copy.title, "sk"), t(copy.description, "sk"));

export default function Page() {
  return (
    <SiteFrame locale="sk" path="/pexeso">
      <PexesoGame locale="sk" />
    </SiteFrame>
  );
}
