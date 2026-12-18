import { notFound } from "next/navigation";
import { Suspense } from "react";
import { editarPostulacion } from "@/app/actions";
import { FormularioPostulacion } from "@/components/FormularioPostulacion";
import { prisma } from "@/lib/prisma";

type Props = { params: Promise<{ id: string }> };

export default function EditarPostulacion({ params }: Props) {
  return (
    <main className="mx-auto max-w-xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-semibold">Editar postulación</h1>
      <Suspense fallback={<p className="text-sm text-zinc-500">Cargando...</p>}>
        <Formulario params={params} />
      </Suspense>
    </main>
  );
}

async function Formulario({ params }: Props) {
  const { id } = await params;
  const postulacion = await prisma.postulacion.findUnique({ where: { id } });
  if (!postulacion) notFound();

  return (
    <FormularioPostulacion
      accion={editarPostulacion.bind(null, id)}
      valores={postulacion}
      textoBoton="Guardar cambios"
    />
  );
}
