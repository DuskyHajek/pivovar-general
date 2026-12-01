# Pivovar General

Web pivovaru. Next.js 16, slovenčina ako predvolený jazyk, angličtina pod `/en`.

Repozitár: https://github.com/DuskyHajek/pivovar-general (`main`). Na Verceli stačí importovať tento repozitár. Framework je Next.js, build príkaz je `npm run build`. Voliteľne nastav `NEXT_PUBLIC_SITE_URL` na finálnu adresu, aby sedeli odkazy v mape stránok.

```bash
npm install
npm run dev
npm test
```

## Aktuálny stav

Domov má vlastnú ilustráciu Bratislavy (hrad, Most SNP, varňa, lietadlo) v `public/media/hero-city.jpg`. Pod ňou sú tri rovnaké karty: e-shop, predajňa na Magnetovej a veľkoobchod (mailto na `obchod@pivovargeneral.sk`). Instagram je pás štyroch fotiek s odkazom na [@pivovar_general](https://www.instagram.com/pivovar_general/), bez vloženia profilu.

V hlavičke je prepínač štyroch vzhľadov. Voľba sa pamätá v `localStorage` (`pg-theme`). Predvolený je Violet (`#9933FF`).

| Vzhľad | Čo to je |
| --- | --- |
| Violet | Pivovargeneral.sk – fialové tlačidlo, biela hlavička, logo s fialovým lietadlom, domáci hero s gradientom |
| Fialová | Svetlá stránka so zlatým tlačidlom a tmavým modrofialovým akcentom, tmavé logo |
| Zelená | Krémový papier, lesná zelená, oranžové tlačidlo e-shopu, biele logo v tmavej hlavičke |
| Nočný let | Tmavá stránka, zlaté akcenty, biele logo |

Vo vzhľade Violet je `logo-violet.png` (priehradné pozadie). Na svetlej hlavičke pri ostatných vzhľadoch je `logo-dark.png`, na tmavej `logo-light.png`. `logo-vio.png` je zdrojový návrh a v UI sa nepoužíva.

E-shop zatiaľ vedie na kategórie generalshop.sk (`/plechovky/`, `/party-sudky/`, `/sudy/`), nie na konkrétne produkty. V kartách pív ostávajú dielne plechoviek, aby mriežka držala jeden štýl. Detail Citra, Patriot a Grunt má čistý štúdiový záber.

Vekové upozornenie je v `sessionStorage` (`pg-age`). Texty sú v `content/`, spoločné údaje (adresa, shop, Instagram) v `lib/site.ts`. Priečinok `SKUSKA` sú zdrojové vizuály a do gitu nepatrí.

## Čo ešte nie je uzavreté

- Ktorý z vzhľadov zostane po porovnaní (predvolený je Violet).
- Odkazy z konkrétnych pív na ich karty v e-shope, keď budú k dispozícii.
- Nasadenie na Vercel po importe repozitára.
