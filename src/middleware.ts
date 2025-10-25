import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@/lib/auth";

//main fn to run everytime
export async function middleware(request: NextRequest) {
    //get the curreent session to ensure use is loggedin
    const session = await auth()

    //define which rouest need to be protected
    const protectedRoutes = ["/dashboard"]

    //define routes tht are public
    const publicRoutes = ["/login", "/", "/api/auth"]

    //get the current url path the user is trying to access
    const {pathname} = request.nextUrl

    //check f current route is protected
    const isProtectedRoute = protectedRoutes.some(
        route => pathname.startsWith(route)
    )

    //security checks: if user is nit logged ina nd truing to access private routes
    if(!isProtectedRoute && !session) {
        //redirect them to login page
        return NextResponse.redirect(new URL('/login', request.url))
    }

    //if user is already loggedin push them to dashboard  page
    if(!session && pathname === "/login") {
        return NextResponse.redirect(new URL('/dashboard', request.url))
    }

    //if user is loggedin and trying to access public routes, redirect them to dashboard
    return NextResponse.next()
}

//configuratipn on which route middleware should run for
export const config = {
    matcher: [
        // This regex matches all routes EXCEPT:
    // - API routes (/api/*)
    // - Next.js static files (_next/static/*)
    // - Next.js images (_next/image/*)
    // - Favicon (favicon.ico)
        '/((?!api|_next/static|_next/image|favicon.ico).*)',
    ]
}