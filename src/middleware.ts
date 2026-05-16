import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const RATE_LIMIT = new Map<string, { count: number; time: number }>();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/_next") || pathname.startsWith("/favicon")) {
    return NextResponse.next();
  }

  const response = NextResponse.next();

  response.headers.set("X-Robots-Tag", "noindex, nofollow");

  if (pathname === "/admin" && request.method === "POST") {
    const ip = request.headers.get("x-forwarded-for") || "unknown";
    const now = Date.now();
    const entry = RATE_LIMIT.get(ip);

    if (entry && now - entry.time < WINDOW_MS) {
      entry.count++;
      if (entry.count > MAX_ATTEMPTS) {
        return new NextResponse("Demasiados intentos. Esperá 15 minutos.", { status: 429 });
      }
    } else {
      RATE_LIMIT.set(ip, { count: 1, time: now });
    }
  }

  if (pathname.startsWith("/admin")) {
    response.headers.set("Cache-Control", "no-store");
    response.headers.set("X-Frame-Options", "DENY");
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
