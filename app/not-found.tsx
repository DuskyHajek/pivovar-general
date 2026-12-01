import { Logo } from "@/components/BrandMark";
import { SiteFrame } from "@/components/SiteFrame";

export default function NotFound() {
  return (
    <SiteFrame locale="sk" path="/">
      <div className="mx-auto max-w-3xl px-4 py-20">
        <Logo surface="paper" tilt className="h-16 w-auto sm:h-20" />
        <h1 className="mt-6 font-display text-6xl">Táto stránka tu nie je.</h1>
        <p className="mt-4">Skúste ponuku pív alebo kontakt na Magnetovej 13.</p>
      </div>
    </SiteFrame>
  );
}
