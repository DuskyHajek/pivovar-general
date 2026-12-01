import { SiteFrame } from "@/components/SiteFrame";
import { FaqView } from "@/components/views/StoryViews";
import { routeCopy } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/site";

const copy = routeCopy["/faq"];

export const metadata = pageMetadata("en", "/faq", t(copy.title, "en"), t(copy.description, "en"));

export default function Page() {
  return (
    <SiteFrame locale="en" path="/faq">
      <FaqView locale="en" />
    </SiteFrame>
  );
}
