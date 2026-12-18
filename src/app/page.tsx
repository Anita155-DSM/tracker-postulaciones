import Link from "next/link";
import { Suspense } from "react";
import { BotonBorrar } from "@/components/BotonBorrar";
import { ESTADOS, ETIQUETAS_ESTADO, leerFiltroEstado, type Estado } from "@/lib/postulaciones";
import { prisma } from "@/lib/prisma";

type Props = {
  searchParams: Promise<{ [clave: string]: string | string[] | undefined }>;
};

export default function Inicio({ searchParams }: Props) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Mis postulaciones</h1>
        <Link
          href="/nueva"
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          Nueva postulación
        </Link>
      </header>
      {/* Leer la URL y la base es trabajo "dinámico": va dentro de Suspense. */}
      <Suspense fallback={<p className="text-sm text-zinc-500">Cargando...</p>}>
        <ListaFiltrada searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function ListaFiltrada({ searchParams }: Props) {
  const filtro = leerFiltroEstado((await searchParams).estado);
  const postulaciones = await prisma.postulacion.findMany({
    where: filtro ? { estado: filtro } : undefined,
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <Filtros activo={filtro} />
      {postulaciones.length === 0 ? (
        <p className="rounded-md border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-500 dark:border-zinc-700">
          {filtro ? "No hay postulaciones con este estado." : "Todavía no cargaste postulaciones."}
        </p>
      ) : (
        <ul className="divide-y divide-zinc-200 rounded-md border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          {postulaciones.map((p) => (
            <li key={p.id} className="flex items-start justify-between gap-4 p-4">
              <div className="min-w-0">
                <p className="font-medium">
                  {p.puesto} <span className="text-zinc-500">en {p.empresa}</span>
                </p>
                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="block truncate text-sm text-blue-600 hover:underline"
                  >
                    {p.link}
                  </a>
                )}
                {p.notas && (
                  <p className="mt-1 whitespace-pre-line text-sm text-zinc-600 dark:text-zinc-400">
                    {p.notas}
                  </p>
                )}
              </div>
              <div className="flex shrink-0 flex-col items-end gap-2">
                <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium dark:bg-zinc-800">
                  {ETIQUETAS_ESTADO[p.estado]}
                </span>
                <div className="flex gap-3">
                  <Link href={`/${p.id}/editar`} className="text-sm hover:underline">
                    Editar
                  </Link>
                  <BotonBorrar id={p.id} empresa={p.empresa} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function Filtros({ activo }: { activo?: Estado }) {
  const opciones: { valor?: Estado; texto: string }[] = [
    { texto: "Todas" },
    ...ESTADOS.map((valor) => ({ valor, texto: ETIQUETAS_ESTADO[valor] })),
  ];

  return (
    <nav aria-label="Filtrar por estado" className="mb-4 flex flex-wrap gap-2">
      {opciones.map(({ valor, texto }) => {
        const seleccionado = valor === activo;
        return (
          <Link
            key={texto}
            href={valor ? `/?estado=${valor}` : "/"}
            aria-current={seleccionado ? "page" : undefined}
            className={`rounded-full border px-3 py-1 text-sm ${
              seleccionado
                ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
                : "border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
            }`}
          >
            {texto}
          </Link>
        );
      })}
    </nav>
  );
}
