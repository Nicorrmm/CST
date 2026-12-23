import type { MetadataRoute } from "next";
import { site, descripcionCorta } from "@/data/site";

/**
 * El manifiesto de la página (/manifest.webmanifest).
 *
 * Es lo que lee el celular cuando alguien guarda el sitio en su pantalla de
 * inicio: el nombre, el ícono y el color de la barra. Google también lo
 * revisa como señal de que el sitio está bien hecho para celular.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.legalName,
    short_name: site.name,
    description: descripcionCorta.es,
    start_url: "/es",
    scope: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    lang: "es-CO",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
