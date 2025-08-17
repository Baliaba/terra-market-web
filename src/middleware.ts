import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/server';

export async function middleware(request: NextRequest) {
  try {
    const { response, user } = await updateSession(request);

    // Routes qui nécessitent une authentification
    const protectedRoutes = ['/dashboard'];
    
    // Routes qui ne doivent être accessibles que si l'utilisateur n'est PAS connecté
    const authRoutes = ['/signin', '/signup'];
    
    const pathname = request.nextUrl.pathname;

    console.log('🛡️ Middleware - Path:', pathname, 'User:', !!user, 'Method:', request.method);

    // // Si l'utilisateur essaie d'accéder à une route protégée sans être connecté
    // if (protectedRoutes.some(route => pathname.startsWith(route)) && !user) {
    //   console.log('🚫 Redirection vers signin - utilisateur non connecté');
    //   const redirectUrl = new URL('/signin', request.url);
    //   redirectUrl.searchParams.set('redirect', pathname);
    //   return NextResponse.redirect(redirectUrl);
    // }

    // // Si l'utilisateur connecté essaie d'accéder aux pages de connexion/inscription
    // // SAUF si c'est une requête avec POST (connexion en cours) ou une requête API
    // if (authRoutes.some(route => pathname.startsWith(route)) && user && request.method === 'GET') {
    //   console.log('✅ Redirection vers dashboard - utilisateur connecté');
    //   return NextResponse.redirect(new URL('/dashboard', request.url));
    // }

    return response;
  } catch (error) {
    console.error('💥 Erreur dans le middleware:', error);
    // En cas d'erreur, laisser passer la requête
    return NextResponse.next();
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public (public files)
     */
    '/((?!_next/static|_next/image|favicon.ico|public|api).*)',
  ],
};
