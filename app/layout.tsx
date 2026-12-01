import type { Metadata } from "next";
import { Barlow_Condensed, Inter, Oswald, Outfit } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import { siteUrl } from "@/lib/site";

const display = Barlow_Condensed({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow",
});

const sans = Outfit({
  subsets: ["latin", "latin-ext"],
  variable: "--font-outfit",
});

const condensed = Oswald({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-oswald",
});

const text = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Pivovar General",
    template: "%s · Pivovar General",
  },
  description: "Remeselný pivovar z Bratislavy.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const headerList = await headers();
  const lang = headerList.get("x-locale") === "en" ? "en" : "sk";

  return (
    <html lang={lang} data-theme="violet" data-scroll-behavior="smooth" className={`${display.variable} ${sans.variable} ${condensed.variable} ${text.variable} h-full`} suppressHydrationWarning>
      <body className="flex min-h-full flex-col font-sans antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('pg-theme');document.documentElement.dataset.theme=(t==='violet'||t==='original'||t==='night'||t==='green')?t:'violet';if(sessionStorage.getItem('pg-age')==='1')document.documentElement.dataset.age='ok'}catch(e){}",
          }}
        />
        {children}
      </body>
    </html>
  );
}
