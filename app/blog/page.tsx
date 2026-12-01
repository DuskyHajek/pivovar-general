import { SiteFrame } from "@/components/SiteFrame";
import { BlogView } from "@/components/views/JournalViews";
import { routeCopy } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/site";

const copy = routeCopy["/blog"];

export const metadata = pageMetadata("sk", "/blog", t(copy.title, "sk"), t(copy.description, "sk"));

export default function Page() {
  return (
    <SiteFrame locale="sk" path="/blog">
      <BlogView locale="sk" />
    </SiteFrame>
  );
}
