import { SiteFrame } from "@/components/SiteFrame";
import { ContactView } from "@/components/views/StoryViews";
import { routeCopy } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/site";

const copy = routeCopy["/kontakt"];

export const metadata = pageMetadata("en", "/kontakt", t(copy.title, "en"), t(copy.description, "en"));

export default function Page() {
  return (
    <SiteFrame locale="en" path="/kontakt">
      <ContactView locale="en" />
    </SiteFrame>
  );
}
