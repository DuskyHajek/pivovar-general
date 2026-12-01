import { SiteFrame } from "@/components/SiteFrame";
import { ContactView } from "@/components/views/StoryViews";
import { routeCopy } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/site";

const copy = routeCopy["/kontakt"];

export const metadata = pageMetadata("sk", "/kontakt", t(copy.title, "sk"), t(copy.description, "sk"));

export default function Page() {
  return (
    <SiteFrame locale="sk" path="/kontakt">
      <ContactView locale="sk" />
    </SiteFrame>
  );
}
