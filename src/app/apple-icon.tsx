import { ImageResponse } from "next/og";
import { LOGO_COMPACTO } from "@/components/Logo";

/**
 * El ícono en PNG (180 × 180).
 *
 * El favicon es un SVG (icon.svg), que los navegadores leen bien, pero dos
 * lectores no: el iPhone, cuando alguien guarda la página en la pantalla de
 * inicio, y Google, que pide un logo en PNG o JPG para la ficha del negocio.
 * Este archivo sirve para los dos. Es el mismo dibujo del favicon: el trazo
 * compacto en blanco sobre el negro cálido de la marca.
 */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#1c1a17",
        }}
      >
        <svg width="120" height="120" viewBox={LOGO_COMPACTO.viewBox}>
          <path
            d={LOGO_COMPACTO.d}
            fill="none"
            stroke="#ffffff"
            strokeWidth={LOGO_COMPACTO.grosor}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    size,
  );
}
