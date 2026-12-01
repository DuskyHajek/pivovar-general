import type { Copy } from "./types";

export const routeCopy: Record<string, { title: Copy; description: Copy }> = {
  "/": {
    title: { sk: "Remeselný pivovar Bratislava", en: "Craft brewery in Bratislava" },
    description: {
      sk: "Remeselný pivovar z Bratislavy. Ležiaky, IPA, kyseláče aj nealko z Magnetovej 13. Predajňa, e-shop a veľkoobchod.",
      en: "A craft brewery in Bratislava. Lagers, IPAs, sours and non-alcoholic beers from Magnetová 13. Shop, online orders and wholesale.",
    },
  },
  "/piva": {
    title: { sk: "Remeselné pivá", en: "Craft beers" },
    description: {
      sk: "Ponuka pivovaru General: ležiaky, IPA, kyseláče a nealko. Každé pivo má vlastnú stránku so štýlom, stupňami a balením.",
      en: "The Pivovar General list: lagers, IPAs, sours and non-alcoholic beers. Each beer has its own page with style, gravity and pack.",
    },
  },
  "/o-nas": {
    title: { sk: "O nás", en: "About" },
    description: {
      sk: "Michal Kováč, otec domovarník a meno po Štefánikovi. Plány 2016, prvé várky 2018, pivovar na Magnetovej v Bratislave.",
      en: "Michal Kováč, a homebrewing father, and a brewery named for Štefánik. Plans in 2016, first batches in 2018, on Magnetová in Bratislava.",
    },
  },
  "/kontakt": {
    title: { sk: "Kontakt", en: "Contact" },
    description: {
      sk: "Predajňa Pivovar General, Magnetová 13, 831 04 Bratislava. Po–Pia 9:00–17:00. Telefón 0917 442 693.",
      en: "Pivovar General shop, Magnetová 13, 831 04 Bratislava. Mon–Fri 9:00–17:00. Phone 0917 442 693.",
    },
  },
  "/velkoobchod": {
    title: { sk: "Veľkoobchod s pivom", en: "Beer wholesale" },
    description: {
      sk: "General na čape pre bary, reštaurácie a pivotéky. Sudy aj plechovky, ochutnávka a veľkoobchodný účet.",
      en: "General on tap for bars, restaurants and bottle shops. Kegs and cans, a tasting, and a wholesale account.",
    },
  },
  "/faq": {
    title: { sk: "Časté otázky", en: "Questions" },
    description: {
      sk: "Kde je predajňa, ako objednať pivo, čo je v sude a ako začať veľkoobchod s pivovarom General.",
      en: "Where the shop is, how to order, what comes in a keg, and how to start wholesale with Pivovar General.",
    },
  },
  "/blog": {
    title: { sk: "Blog", en: "Blog" },
    description: {
      sk: "Články pivovaru General o ležiaku, IPA a remeselnom pive.",
      en: "Pivovar General articles on lager, IPA and craft beer.",
    },
  },
  "/pexeso": {
    title: { sk: "Pexeso", en: "Memory" },
    description: {
      sk: "Pexeso s plechovkami pivovaru General z Bratislavy. Otočte dvojice a nájdite osem pív.",
      en: "A memory game with cans from Pivovar General in Bratislava. Turn the pairs and find eight beers.",
    },
  },
  "/ochrana-sukromia": {
    title: { sk: "Ochrana údajov", en: "Privacy" },
    description: {
      sk: "Ako web Pivovar General narába s cookies a kto je správca osobných údajov.",
      en: "How the Pivovar General website handles cookies, and who the data controller is.",
    },
  },
};
