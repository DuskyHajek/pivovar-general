import type { Article } from "./types";

export const posts: Article[] = [
  {
    slug: "leziak-alebo-ipa",
    title: {
      sk: "Ležiak alebo IPA? Spoznajte rozdiel.",
      en: "Lager or IPA? Learn the difference.",
    },
    description: {
      sk: "Čistý a vyvážený ležiak, alebo aromatická IPA? Rozdiel v kvasení, chmeli a chuti, a ako ich ochutnať vedľa seba.",
      en: "A clean, balanced lager, or an aromatic IPA? The difference in fermentation, hops and flavour, and how to taste them side by side.",
    },
    date: "2026-09-22",
    image: "/media/flight.webp",
    sections: [
      {
        heading: { sk: "Ležiak: priestor pre rovnováhu", en: "Lager: room for balance" },
        paragraphs: [
          {
            sk: "Jeden býva čistý a vyvážený, druhý často zaujme výraznou chmeľovou arómou. Ležiak a IPA ponúkajú odlišné chuťové zážitky.",
            en: "One is often clean and balanced, the other draws you in with a bold hop aroma. Lager and IPA are different experiences in the glass.",
          },
          {
            sk: "Ležiaky patria medzi spodne kvasené pivá. Ich charakter sa často opiera o vyváženie sladovej chuti a chmeľovej horkosti. Pri svetlom ležiaku môžete nájsť tóny čerstvého pečiva, jemnú sladovosť či bylinnú a korenistú chmeľovú arómu.",
            en: "Lagers are bottom-fermented. Their character often rests on the balance of malt and hop bitterness. In a pale lager you may find fresh bread, gentle malt sweetness, or a herbal and spicy hop aroma.",
          },
          {
            sk: "Ležiak preto nemusí znamenať nenápadné pivo. Práve pri čistejšom chuťovom profile vyniknú aj malé rozdiely v surovinách a spracovaní.",
            en: "A lager does not have to be a quiet beer. A cleaner profile is exactly where small differences in ingredients and process show up.",
          },
        ],
      },
      {
        heading: { sk: "IPA: chmeľ v hlavnej úlohe", en: "IPA: hops in the lead" },
        paragraphs: [
          {
            sk: "IPA je skratka názvu India Pale Ale. Ide o skupinu vrchne kvasených pivných štýlov, pri ktorých hrá výraznú úlohu chmeľ. Vo vôni sa môžu objaviť citrusy, tropické ovocie, živica alebo kvetinové tóny.",
            en: "IPA is short for India pale ale. It is a family of top-fermented styles in which hops do a lot of the talking. The aroma may show citrus, tropical fruit, resin or flowers.",
          },
          {
            sk: "Nie každá IPA je rovnaká. Niektoré sú suchšie a výrazne horké, iné pôsobia mäkšie, ovocnejšie a plnšie. Konkrétny prejav závisí od odrôd chmeľu aj od toho, ako s nimi pivovarník pracuje.",
            en: "Not every IPA is the same. Some are drier and firmly bitter, others softer, fruitier and fuller. It depends on the hop varieties and on how the brewer uses them.",
          },
        ],
      },
      {
        heading: {
          sk: "Ovocná vôňa neznamená pridané ovocie",
          en: "A fruity aroma is not always added fruit",
        },
        paragraphs: [
          {
            sk: "Ak v pive cítite mango, grapefruit alebo marakuju, nemusí to znamenať, že ich niekto pridal priamo do receptu. Podobné arómy dokážu vytvoriť aj určité odrody chmeľu a svoj podiel môžu mať kvasinky.",
            en: "If you smell mango, grapefruit or passion fruit, it does not always mean someone stirred that fruit into the recipe. Certain hop varieties can create those aromas, and yeast can play a part too.",
          },
        ],
      },
      {
        heading: { sk: "Ktoré si vybrať?", en: "Which one should you pick?" },
        paragraphs: [
          {
            sk: "Ak máte chuť na vyvážený sladový základ a čisté doznievanie, začnite ležiakom. Ak vás láka výraznejšia vôňa a objavovanie chmeľových tónov, skúste IPA. Berte to ako orientáciu. Ľahká IPA môže pôsobiť jemnejšie než výrazne chmelený ležiak.",
            en: "If you want a balanced malt base and a clean finish, start with a lager. If you want a louder aroma and hop exploration, try an IPA. Treat that as a compass, not a rule. A light IPA can feel gentler than a heavily hopped lager.",
          },
          {
            sk: "Jednoduchý spôsob, ako si rozdiel zapamätať, je porovnať menšie vzorky oboch štýlov. Najprv farbu a vôňu, potom chuť a pocit po napití. Na rôzne príležitosti vám môže sadnúť iné pivo.",
            en: "An easy way to remember the difference is to taste small samples of both. Look and smell first, then taste, then notice what stays after the sip. A different occasion may call for a different beer.",
          },
        ],
      },
    ],
  },
  {
    slug: "co-je-remeselne-pivo",
    title: { sk: "Čo je remeselné pivo?", en: "What is craft beer?" },
    description: {
      sk: "Remeselné pivo nie je jeden štýl. Čo ho robí iným a akú úlohu hrajú slad, chmeľ a kvasinky.",
      en: "Craft beer is not one style. What sets it apart, and what malt, hops and yeast actually do.",
    },
    date: "2026-09-22",
    image: "/media/brewery.webp",
    sections: [
      {
        heading: { sk: "Pivo s vlastným charakterom", en: "Beer with a character of its own" },
        paragraphs: [
          {
            sk: "Za každým pivom je recept, výber surovín a množstvo rozhodnutí pri varení. Remeselné pivo sa spája s dôrazom na chuť, suroviny a ľudí, ktorí ho varia. Nie je to jeden konkrétny štýl.",
            en: "Every beer has a recipe, a choice of ingredients and a string of decisions in the brewhouse. Craft beer is tied to flavour, ingredients and the people who brew it. It is not one single style.",
          },
          {
            sk: "Môže ísť o ľahký ležiak, výraznú IPA, tmavý stout alebo svieže kyslé pivo. Niekedy hľadáte čistú, vyváženú chuť. Inokedy citrus, pražené tóny alebo niečo, čo ste v pohári ešte nemali.",
            en: "It can be a light lager, a loud IPA, a dark stout or a bright sour. Sometimes you want something clean and balanced. Sometimes you want citrus, roast, or a flavour you have not met before.",
          },
        ],
      },
      {
        heading: {
          sk: "Štyri základné suroviny, množstvo možností",
          en: "Four basic ingredients, a lot of room",
        },
        paragraphs: [
          {
            sk: "Voda, slad, chmeľ a kvasinky. Základ pôsobí jednoducho, no každá surovina mení výsledok. Slad dodáva chuť a farbu. Chmeľ horkosť aj arómu, ktorá môže pripomínať citrusy, kvety alebo živicu. Kvasinky počas kvasenia vytvárajú alkohol a ďalšie látky, ktoré dotvárajú profil. Svoju úlohu má aj zloženie vody.",
            en: "Water, malt, hops and yeast. The list looks simple, and each part still changes the beer. Malt brings flavour and colour. Hops bring bitterness and aroma that can recall citrus, flowers or resin. Yeast makes the alcohol and other compounds that finish the profile. The water matters too.",
          },
          {
            sk: "Zmena jediného detailu dokáže posunúť celý charakter piva.",
            en: "Change one detail and the whole character of the beer can shift.",
          },
        ],
      },
      {
        heading: { sk: "Nejde len o horkosť", en: "It is not only about bitterness" },
        paragraphs: [
          {
            sk: "Výrazné pivo nemusí byť automaticky veľmi horké. Pri ochutnávaní si všímajte vôňu, plnosť, sýtenie aj to, čo zostane po napití. Na tieto otázky neexistuje správna odpoveď. Dôležité je zistiť, čo chutí práve vám.",
            en: "A vivid beer is not automatically a very bitter one. Notice the aroma, the body, the carbonation and what remains after you swallow. There is no correct answer. The point is to learn what you actually like.",
          },
          {
            sk: "Nemusíte poznať desiatky štýlov. Začnite tým, čo vám je blízke, a občas skúste niečo nové. Ak máte radi ležiaky, siahnite po inom chmelení. Ak vás lákajú ovocné arómy, skúste pale ale.",
            en: "You do not need a catalogue of styles. Start close to what you already like, then try something new. If you like lagers, try a different hop. If fruit aromas pull you in, try a pale ale.",
          },
        ],
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
