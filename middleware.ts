import { NextRequest, NextResponse } from "next/server";
import { isValidBasicAuth } from "@/lib/staging-auth";

export function middleware(request: NextRequest) {
  // Enable only in the staging deployment. Production remains public when this
  // variable is absent or set to "false".
  if (process.env.STAGING_AUTH_ENABLED !== "true") {
    return NextResponse.next();
  }

  // Fail closed if staging authentication was enabled but credentials were
  // not configured in the deployment environment.
  if (!process.env.STAGING_AUTH_USER || !process.env.STAGING_AUTH_PASSWORD) {
    return new NextResponse("Staging authentication is not configured.", {
      status: 503,
      headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow, noarchive" },
    });
  }

  if (!isValidBasicAuth(request.headers.get("authorization"))) {
    return new NextResponse("Authentication required.", {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="ViraStak Staging", charset="UTF-8"',
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow, noarchive",
      },
    });
  }

  const response = NextResponse.next();
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  return response;
}

export const config = {
  matcher: ["/:path*"],
};
