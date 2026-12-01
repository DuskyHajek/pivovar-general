import { SiteFrame } from "@/components/SiteFrame";
import { LegalView } from "@/components/views/JournalViews";
import { routeCopy } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/site";

const copy = routeCopy["/ochrana-sukromia"];

export const metadata = pageMetadata("en", "/ochrana-sukromia", t(copy.title, "en"), t(copy.description, "en"));

export default function Page() {
  return (
    <SiteFrame locale="en" path="/ochrana-sukromia">
      <LegalView locale="en" />
    </SiteFrame>
  );
}
