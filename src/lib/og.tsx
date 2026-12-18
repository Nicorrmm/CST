import { ImageResponse } from "next/og";
import { site } from "@/data/site";
import { LOGO } from "@/components/Logo";

/**
 * La imagen que aparece cuando alguien pega un enlace del sitio en WhatsApp,
 * en Instagram o en un chat. Se genera al compilar, una por página.
 *
 * Mismo lenguaje que el sitio: blanco, el logo y el texto en negro cálido.
 * No se cargan fuentes externas a propósito — traer un binario de tipografía
 * en tiempo de build hace que el deploy dependa de que Google esté arriba.
 */

export const tamanoOg = { width: 1200, height: 630 };
export const tipoOg = "image/png";

export function imagenOg({
  titulo,
  precio,
  etiqueta,
}: {
  titulo: string;
  /** El "desde $X", si la página tiene precio. */
  precio?: string;
  /** El renglón chico de arriba. */
  etiqueta?: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#ffffff",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Marca: el logo «Suave», el mismo trazo de Logo.tsx. Es un solo
            path, que Satori dibuja sin problema. */}
        <div style={{ display: "flex" }}>
          <svg width="155" height="70" viewBox={LOGO.viewBox}>
            <path
              d={LOGO.d}
              fill="none"
              stroke="#1c1a17"
              strokeWidth={LOGO.grosor}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Título */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          {etiqueta && (
            <div
              style={{
                display: "flex",
                fontSize: "24px",
                fontWeight: 700,
                letterSpacing: "4px",
                textTransform: "uppercase",
                color: "#5f5f5f",
                marginBottom: "24px",
              }}
            >
              {etiqueta}
            </div>
          )}
          <div
            style={{
              display: "flex",
              fontSize: titulo.length > 46 ? "72px" : "88px",
              fontWeight: 800,
              letterSpacing: "-3px",
              lineHeight: 1.02,
              color: "#1c1a17",
              maxWidth: "1000px",
            }}
          >
            {titulo}
          </div>
        </div>

        {/* Pie: precio a la izquierda, ciudad a la derecha */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "3px solid #1c1a17",
            paddingTop: "28px",
          }}
        >
          {precio ? (
            <div
              style={{
                display: "flex",
                backgroundColor: "#1c1a17",
                color: "#ffffff",
                fontSize: "32px",
                fontWeight: 800,
                padding: "12px 24px",
              }}
            >
              {precio}
            </div>
          ) : (
            <div style={{ display: "flex", fontSize: "28px", color: "#5f5f5f" }}>
              {site.domain}
            </div>
          )}

          {/* Una sola cadena, no {ciudad}, {país}: Satori cuenta cada trozo
              como un hijo y exige display:flex apenas hay más de uno. */}
          <div style={{ display: "flex", fontSize: "28px", color: "#5f5f5f" }}>
            {`${site.address.city}, ${site.address.country}`}
          </div>
        </div>
      </div>
    ),
    tamanoOg,
  );
}
