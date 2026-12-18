"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { EstadoFormulario } from "@/app/actions";
import { ESTADOS, ETIQUETAS_ESTADO, type Estado } from "@/lib/postulaciones";

type Valores = {
  empresa: string;
  puesto: string;
  link: string | null;
  estado: Estado;
  notas: string | null;
};

type Props = {
  accion: (estado: EstadoFormulario, formData: FormData) => Promise<EstadoFormulario>;
  valores?: Valores;
  textoBoton: string;
};

const claseCampo =
  "mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900";

export function FormularioPostulacion({ accion, valores, textoBoton }: Props) {
  const [estado, accionFormulario, enviando] = useActionState(accion, {});
  const errores = estado.errores ?? {};

  return (
    <form action={accionFormulario} className="space-y-4">
      <Campo etiqueta="Empresa" error={errores.empresa}>
        <input name="empresa" defaultValue={valores?.empresa} required className={claseCampo} />
      </Campo>
      <Campo etiqueta="Puesto" error={errores.puesto}>
        <input name="puesto" defaultValue={valores?.puesto} required className={claseCampo} />
      </Campo>
      <Campo etiqueta="Link del aviso" error={errores.link}>
        <input name="link" type="url" defaultValue={valores?.link ?? ""} className={claseCampo} />
      </Campo>
      <Campo etiqueta="Estado" error={errores.estado}>
        <select name="estado" defaultValue={valores?.estado ?? "POSTULADA"} className={claseCampo}>
          {ESTADOS.map((opcion) => (
            <option key={opcion} value={opcion}>
              {ETIQUETAS_ESTADO[opcion]}
            </option>
          ))}
        </select>
      </Campo>
      <Campo etiqueta="Notas" error={errores.notas}>
        <textarea name="notas" rows={4} defaultValue={valores?.notas ?? ""} className={claseCampo} />
      </Campo>
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={enviando}
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900"
        >
          {enviando ? "Guardando..." : textoBoton}
        </button>
        <Link href="/" className="px-4 py-2 text-sm text-zinc-600 hover:underline dark:text-zinc-400">
          Cancelar
        </Link>
      </div>
    </form>
  );
}

function Campo({
  etiqueta,
  error,
  children,
}: {
  etiqueta: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-sm font-medium">
      {etiqueta}
      {children}
      {error && <span className="mt-1 block text-sm text-red-600">{error}</span>}
    </label>
  );
}
