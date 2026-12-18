"use client";

import { useTransition } from "react";
import { borrarPostulacion } from "@/app/actions";

export function BotonBorrar({ id, empresa }: { id: string; empresa: string }) {
  const [borrando, iniciar] = useTransition();

  return (
    <button
      type="button"
      disabled={borrando}
      onClick={() => {
        if (confirm(`¿Borrar la postulación a ${empresa}?`)) {
          iniciar(() => borrarPostulacion(id));
        }
      }}
      className="text-sm text-red-600 hover:underline disabled:opacity-50"
    >
      {borrando ? "Borrando..." : "Borrar"}
    </button>
  );
}
