import { planePath } from "@/components/plane-path";

type LogoProps = {
  surface?: "header" | "paper";
  className?: string;
  tilt?: boolean;
  alt?: string;
};

export function Logo({ surface = "header", className, tilt, alt = "Pivovar General" }: LogoProps) {
  const size = className ?? (surface === "header" ? "h-10 w-auto sm:h-16" : "h-14 w-auto sm:h-[4.5rem]");
  const tiltClass = tilt ? "-rotate-6" : "";

  return (
    <span data-logo-surface={surface} className={`inline-flex items-center ${tiltClass}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/logo-light.png" alt={alt} className={`logo-light ${size}`} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/logo-dark.png" alt={alt} className={`logo-dark ${size}`} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/logo-violet.png" alt={alt} className={`logo-violet ${size}`} />
    </span>
  );
}

type PlaneProps = {
  className?: string;
  ghost?: boolean;
};

export function Plane({ className = "h-6 w-9", ghost }: PlaneProps) {
  const tone = ghost ? "text-brand opacity-[0.07]" : "text-current";

  return (
    <svg viewBox="-36 -24 72 48" aria-hidden="true" className={`inline-block shrink-0 fill-current ${tone} ${className}`}>
      <path fillRule="evenodd" d={planePath} />
    </svg>
  );
}