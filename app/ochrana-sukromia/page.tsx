import { SiteFrame } from "@/components/SiteFrame";
import { LegalView } from "@/components/views/JournalViews";
import { routeCopy } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/site";

const copy = routeCopy["/ochrana-sukromia"];

export const metadata = pageMetadata("sk", "/ochrana-sukromia", t(copy.title, "sk"), t(copy.description, "sk"));

export default function Page() {
  return (
    <SiteFrame locale="sk" path="/ochrana-sukromia">
      <LegalView locale="sk" />
    </SiteFrame>
  );
}
