import { timingSafeEqual } from "node:crypto";

import { NextResponse, type NextRequest } from "next/server";

function statsKeyOk(given: string | null): boolean {
  const expected = process.env.STATS_KEY;
  if (!expected || !given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function proxy(request: NextRequest) {
  // Private stats page: refuse outright without the right key, and never cache it.
  if (!statsKeyOk(request.nextUrl.searchParams.get("key"))) {
    return new NextResponse("Not found", {
      status: 404,
      headers: { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" },
    });
  }

  const res = NextResponse.next();
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "private, no-store");
  return res;
}

export const config = {
  matcher: ["/stats", "/stats/:path*"],
};
