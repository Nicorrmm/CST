import Image from "next/image";
import { proyectos as obtenerProyectos } from "@/data/contenido";
import type { Proyecto } from "@/data/tipos";
import type { Idioma } from "@/i18n/idiomas";
import type { Textos } from "@/i18n/textos";
import { TituloSeccion } from "./ui";
import Revelar from "./Revelar";
import Progreso from "./movimiento/Progreso";
import VideoVitrina from "./VideoVitrina";
import Carrusel from "./Carrusel";

/**
 * Trabajo real.
 *
 * Cada proyecto se cuenta en tres tiempos, de lo que se ve a lo que hay
 * detrás:
 *   1. Vitrina: el recorrido en video, en computador y en celular a la vez.
 *   2. El problema, qué hicimos y los datos que se pueden comprobar.
 *   3. Las capturas en fila, para pasarlas con el dedo.
 * Si el proyecto trae software interno, va después, en su propio bloque.
 *
 * Todo sale de capturas del sitio en vivo, no de mockups.
 */

function Etiquetas({ items }: { items: string[] }) {
  return (
    <p className="flex flex-wrap gap-2">
      {items.map((tec) => (
        <span
          key={tec}
          className="rounded-full bg-suave px-3 py-1.5 text-xs font-semibold text-gris"
        >
          {tec}
        </span>
      ))}
    </p>
  );
}

function Ficha({
  p,
  indice,
  t,
}: {
  p: Proyecto;
  indice: number;
  t: Textos;
}) {
  const [principal] = p.capturas;

  return (
    <article className="border-t border-filete pt-12 md:pt-16">
      {/* Encabezado: quién es y adónde ir a mirarlo */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gris">
            {String(indice + 1).padStart(2, "0")} · {p.servicioLabel}
          </p>
          <h3 className="mt-4 text-[clamp(2rem,5vw,3.75rem)] tracking-[-0.03em]">
            {p.nombre}
          </h3>
          <p className="mt-2 text-sm text-gris">
            {p.sector} · {p.ciudad} · {p.anio}
          </p>
          <p className="mt-6 text-lg leading-relaxed">{p.resumen}</p>
        </div>

        {p.url && (
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="barrido inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-acento px-6 py-3.5 font-semibold tracking-tight text-blanco transition-colors duration-300 [--color-barrido:var(--color-acento-hondo)] lg:self-end"
          >
            {t.verSitioEnVivo}
            <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>

      {/* 1. Vitrina */}
      <div className="mt-10 md:mt-14">
        {p.videos ? (
          <VideoVitrina
            escritorio={p.videos.escritorio}
            celular={p.videos.celular}
            descripcion={p.videos.descripcion}
            pausar={t.pausarVideo}
            reproducir={t.reproducirVideo}
          />
        ) : (
          principal && (
            <Progreso modo="paso" hasta={0.45} className="marco recorte">
              <Image
                src={principal.src}
                alt={principal.alt}
                width={1389}
                height={868}
                priority={indice === 0}
                sizes="100vw"
                className="w-full"
              />
            </Progreso>
          )
        )}
      </div>

      {/* 2. El problema y lo que hicimos */}
      <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-[1fr_1fr_0.9fr] lg:gap-14">
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-gris">
            {t.elProblema}
          </h4>
          <p className="mt-3 leading-relaxed text-gris">{p.problema}</p>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-gris">
            {t.queLeHice}
          </h4>
          <p className="mt-3 leading-relaxed">{p.solucion}</p>
        </div>
        <div>
          <dl className="grid grid-cols-3 gap-4 border-t border-filete pt-5 lg:grid-cols-1 lg:gap-5 lg:border-t-0 lg:pt-0">
            {p.datos.map((d) => (
              <div key={d.label}>
                <dt className="text-[0.6875rem] font-semibold uppercase leading-tight tracking-[0.1em] text-gris">
                  {d.label}
                </dt>
                <dd className="cifra mt-1.5 text-lg font-semibold tracking-tight">
                  {d.value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-6">
            <Etiquetas items={p.stack} />
          </div>
        </div>
      </div>

      {/* 3. Las capturas en fila */}
      <div className="mt-14 md:mt-20">
        <Carrusel
          capturas={p.capturas}
          etiqueta={t.galeria(p.nombre)}
          anterior={t.anterior}
          siguiente={t.siguiente}
        />
      </div>

      {/* Software interno, si lo hay */}
      {p.software && (
        <div className="mt-16 rounded-[2rem] bg-suave p-6 sm:p-10 md:mt-24 lg:p-14">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
            <div>
              <h4 className="text-[clamp(1.5rem,3vw,2.25rem)] tracking-[-0.03em]">
                {p.software.titulo}
              </h4>
              <p className="mt-4 text-lg leading-relaxed">
                {p.software.resumen}
              </p>
              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.14em] text-gris">
                {t.queHace}
              </p>
              <ul className="mt-3 space-y-2.5">
                {p.software.funciones.map((f) => (
                  <li key={f} className="flex gap-3 leading-snug">
                    <span
                      aria-hidden="true"
                      className="mt-[0.45em] size-1.5 shrink-0 rounded-full bg-turquesa"
                    />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Etiquetas items={p.software.stack} />
              </div>
            </div>

            <div>
              {p.software.videos ? (
                <VideoVitrina
                  escritorio={p.software.videos.escritorio}
                  celular={p.software.videos.celular}
                  descripcion={p.software.videos.descripcion}
                  pausar={t.pausarVideo}
                  reproducir={t.reproducirVideo}
                />
              ) : (
                p.software.capturas[0] && (
                  <Progreso modo="paso" hasta={0.45} className="marco recorte bg-blanco">
                    <Image
                      src={p.software.capturas[0].src}
                      alt={p.software.capturas[0].alt}
                      width={1389}
                      height={868}
                      loading="lazy"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="w-full"
                    />
                  </Progreso>
                )
              )}
            </div>
          </div>

          {p.software.capturas.length > 1 && (
            <div className="mt-12 md:mt-16">
              <Carrusel
                capturas={p.software.capturas}
                etiqueta={t.galeriaSoftware(p.nombre)}
                anterior={t.anterior}
                siguiente={t.siguiente}
              />
            </div>
          )}
        </div>
      )}
    </article>
  );
}

export default function Proyectos({
  lang,
  t,
  antetitulo,
  titulo,
  bajada,
}: {
  lang: Idioma;
  t: Textos;
  antetitulo?: string;
  titulo?: string;
  bajada?: string;
}) {
  const lista = obtenerProyectos(lang);

  return (
    <section id="proyectos" className="seccion">
      <div className="contenedor">
        <Revelar>
          <TituloSeccion
            antetitulo={antetitulo ?? t.proyectosAntetitulo}
            titulo={titulo ?? t.proyectosTitulo}
            bajada={bajada ?? t.proyectosBajada}
          />
        </Revelar>

        <div className="mt-16 space-y-20 md:mt-20 md:space-y-28">
          {lista.map((p, i) => (
            <Revelar key={p.slug}>
              <Ficha p={p} indice={i} t={t} />
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  );
}
