export { auth as middleware } from "@/lib/auth";

export const config = {
  matcher: [
    /*
     * Match all paths EXCEPT:
     * - _next/static  (Next.js static assets)
     * - _next/image   (Next.js image optimization)
     * - favicon.ico
     * - api/auth      (NextAuth endpoints)
     */
     "/((?!_next/static|_next/image|favicon.ico|api/auth|landing.html).*)",
  ],
};
