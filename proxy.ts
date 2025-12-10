import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isProtectedRoute = createRouteMatcher(["/dashboard(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  // Dacă userul încearcă să intre pe /dashboard și nu e logat,
  // Clerk îl trimite automat la /sign-in
  if (isProtectedRoute(req)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    // Rulăm proxy-ul pentru toate rutele care NU sunt fișiere statice
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Și pentru rutele de API
    "/(api|trpc)(.*)",
  ],
};
