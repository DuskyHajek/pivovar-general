import { SiteFrame } from "@/components/SiteFrame";
import { BlogView } from "@/components/views/JournalViews";
import { routeCopy } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/site";

const copy = routeCopy["/blog"];

export const metadata = pageMetadata("en", "/blog", t(copy.title, "en"), t(copy.description, "en"));

export default function Page() {
  return (
    <SiteFrame locale="en" path="/blog">
      <BlogView locale="en" />
    </SiteFrame>
  );
}
