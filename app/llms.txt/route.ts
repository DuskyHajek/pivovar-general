import { beers } from "@/content/beers";
import { posts } from "@/content/posts";
import { siteUrl } from "@/lib/site";

export function GET() {
  const pages = [
    ["/", "Domov / Home"],
    ["/piva", "Ponuka pív / Beers"],
    ["/o-nas", "O nás / About"],
    ["/kontakt", "Kontakt / Contact. Magnetová 13, 831 04 Bratislava. Po–Pia 9:00–17:00."],
    ["/velkoobchod", "Veľkoobchod / Wholesale"],
    ["/faq", "FAQ"],
    ["/blog", "Blog"],
    ["/ochrana-sukromia", "Ochrana údajov / Privacy"],
  ];

  const lines = [
    "# Pivovar General",
    "",
    "> Remeselný pivovar z Bratislavy. Predajňa: Magnetová 13, 831 04 Bratislava. Po–Pia 9:00–17:00.",
    "> Craft brewery in Bratislava. Shop: Magnetová 13, 831 04 Bratislava. Mon–Fri 9:00–17:00.",
    "> Plány 2016, prvé várky 2018. E-shop: https://www.generalshop.sk/",
    "> Text je určený na čítanie a odpovede, nie ako súhlas s tréningom modelov.",
    "",
    "## Stránky",
    ...pages.flatMap(([path, label]) => [
      `- [${label}](${siteUrl}${path})`,
      `- [${label} EN](${siteUrl}${path === "/" ? "/en" : `/en${path}`})`,
    ]),
    "",
    "## Pivá",
    ...beers.map((beer) => `- [${beer.name}](${siteUrl}/piva/${beer.slug}): ${beer.summary.sk}`),
    "",
    "## Články",
    ...posts.map((post) => `- [${post.title.sk}](${siteUrl}/blog/${post.slug}): ${post.description.sk}`),
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
