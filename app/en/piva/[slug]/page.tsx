import type { Metadata } from "next";
import { SiteFrame } from "@/components/SiteFrame";
import { BeerView } from "@/components/views/BeerViews";
import { beers } from "@/content/beers";
import { beerMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return beers.map((beer) => ({ slug: beer.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return beerMetadata("en", slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <SiteFrame locale="en" path={`/piva/${slug}`}>
      <BeerView locale="en" slug={slug} />
    </SiteFrame>
  );
}
