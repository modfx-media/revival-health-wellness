import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const DRAFT_COOKIE = "__prerender_bypass";
const DRAFT_OFF_PARAM = "cms_draft";
const DRAFT_ROUTE = "/next/draft";
const PASSTHROUGH_PREFIXES = ["/admin", "/api", "/next", "/_next"];
const PASSTHROUGH_PATHS = new Set(["/sitemap.xml", "/robots.txt"]);

function isPassthrough(pathname: string): boolean {
  if (PASSTHROUGH_PATHS.has(pathname)) return true;
  return PASSTHROUGH_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

/**
 * Public pages are static and cached. A request that carries a draft cookie
 * is rewritten to the dynamic draft route, which decides what to render.
 */
export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  if (!request.cookies.has(DRAFT_COOKIE)) return NextResponse.next();
  if (searchParams.get(DRAFT_OFF_PARAM) === "off") return NextResponse.next();
  if (isPassthrough(pathname)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? DRAFT_ROUTE : `${DRAFT_ROUTE}${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|mp4|webm|css|js)$).*)",
  ],
};
