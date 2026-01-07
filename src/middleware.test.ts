import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { AccessControl } from "./services/auth/AccessControl";
import { CryptoValidator } from "./services/auth/CryptoValidator";
import { IntrospectionValidator } from "./services/auth/IntrospectionValidator";

// Inyección de dependencias (Configuración)
const validator = new CryptoValidator(
  process.env.NEXT_PUBLIC_KEYCLOAK_ISSUER!,
  process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID!
);

const introspectionValidator = new IntrospectionValidator();

const accessControl = new AccessControl("mfe-template-role");
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("mfe_token")?.value;

  // 1. DEFINIR RUTAS PÚBLICAS (Importante)
  // No redirigir si ya estamos en la raíz o en la página de auth
  if (pathname === "/" || pathname === "/auth") {
    return NextResponse.next();
  }

  console.log("[MFE] Evaluando ruta protegida:", pathname, { token });

  if (!token) {
    console.log("[MFE] Sin token, redirigiendo a la raíz para Handshake");

    // Si es una petición de API, devolvemos 401
    if (pathname.startsWith("/api")) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    // Si es una página, redirigimos a la raíz (donde ocurre el apretón de manos)
    return NextResponse.redirect(new URL("/auth", request.url));
  }

  try {
    // Validación del token...
    await validator.validate(token);
    return NextResponse.next();
  } catch (error) {
    const response = NextResponse.redirect(new URL("/", request.url));
    response.cookies.delete("mfe_token");
    return response;
  }
}

// export const config = {
//   matcher: ["/admin/:path*", "/api/:path*"], // Rutas protegidas
// };
export const config = {
  matcher: [
    /*
     * Coincide con todas las rutas excepto:
     * 1. /api (si no quieres que el middleware de Next la toque)
     * 2. /_next (archivos internos de Next.js)
     * 3. /static (archivos estáticos)
     * 4. favicon.ico, etc.
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
