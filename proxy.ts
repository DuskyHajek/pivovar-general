import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);
  const path = request.nextUrl.pathname;
  const english = path === "/en" || path.startsWith("/en/");
  requestHeaders.set("x-locale", english ? "en" : "sk");
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!_next|media|favicon.ico|.*\\..*).*)"],
};
