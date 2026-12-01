import type { Metadata } from "next";
import { SiteFrame } from "@/components/SiteFrame";
import { PostView } from "@/components/views/JournalViews";
import { posts } from "@/content/posts";
import { postMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return postMetadata("en", slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <SiteFrame locale="en" path={`/blog/${slug}`}>
      <PostView locale="en" slug={slug} />
    </SiteFrame>
  );
}
