import type { NextConfig } from "next";

/**
 * Cabeceras de seguridad: instrucciones que la página le da al navegador en
 * cada visita. Cada una cierra una puerta conocida.
 */
const cabeceras = [
  // No adivinar el tipo de un archivo: un .txt nunca se ejecuta como código.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Al salir hacia otro sitio, contarle solo "vengo de somoscst.com", no la página exacta.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Apagar lo que el sitio no usa: cámara, micrófono, ubicación, pagos.
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  // Siempre HTTPS, también en los subdominios, por dos años.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  // Que ningún otro sitio meta el nuestro en un marco para engañar clics.
  // (Para navegadores viejos; los nuevos usan frame-ancestors, abajo.)
  { key: "X-Frame-Options", value: "DENY" },
  /*
   * La parte de la lista blanca (CSP) que no puede romper nada: nadie nos
   * enmarca, nadie cambia la dirección base de los enlaces, sin plugins
   * viejos tipo Flash, y los formularios HTML solo se mandan a nosotros.
   */
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'",
  },
  /*
   * La lista blanca completa, en modo "solo avisar": no bloquea nada, solo
   * escribe en la consola del navegador lo que bloquearía. Cuando la
   * consola esté limpia en todas las páginas (con Analytics, Turnstile y la
   * agenda), se pasa a la cabecera de arriba. Ver cst-seguridad-web.
   * 'unsafe-inline' en scripts hace falta porque Next mete scripts en la
   * página; quitarlo exige "nonces" (una clave por visita) y es otro trabajo.
   */
  {
    key: "Content-Security-Policy-Report-Only",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://challenges.cloudflare.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https://www.googletagmanager.com https://*.google-analytics.com",
      "font-src 'self'",
      "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://challenges.cloudflare.com",
      "frame-src https://challenges.cloudflare.com https://calendar.google.com",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "object-src 'none'",
      "form-action 'self'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async headers() {
    return [{ source: "/:path*", headers: cabeceras }];
  },
  images: {
    // AVIF primero, WebP como respaldo. Next negocia el formato por Accept header.
    formats: ["image/avif", "image/webp"],
    deviceSizes: [375, 640, 828, 1080, 1280, 1920],
  },
  /**
   * Por defecto compila en .next, como siempre.
   *
   * `npm run build:check` le pasa otra carpeta por NEXT_DIST_DIR. Eso permite
   * compilar con `npm run dev` corriendo: si los dos escriben en .next, el
   * build le borra al servidor de desarrollo los trozos que tiene cargados y
   * este empieza a devolver "Cannot find module './611.js'" en media web,
   * hasta que lo reinicias. Con carpetas distintas no se pisan.
   */
  distDir: process.env.NEXT_DIST_DIR || ".next",

  /**
   * "/" pelado no existe: todo el sitio vive dentro de /es o /en.
   *
   * No es permanente a propósito. Si algún día se detecta el idioma del
   * navegador para mandar a cada quien al suyo, una redirección 308 ya
   * cacheada en los navegadores de medio mundo sería un dolor de cabeza.
   */
  async redirects() {
    return [{ source: "/", destination: "/es", permanent: false }];
  },
};

export default nextConfig;
