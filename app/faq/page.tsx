import { SiteFrame } from "@/components/SiteFrame";
import { FaqView } from "@/components/views/StoryViews";
import { routeCopy } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/site";

const copy = routeCopy["/faq"];

export const metadata = pageMetadata("sk", "/faq", t(copy.title, "sk"), t(copy.description, "sk"));

export default function Page() {
  return (
    <SiteFrame locale="sk" path="/faq">
      <FaqView locale="sk" />
    </SiteFrame>
  );
}
