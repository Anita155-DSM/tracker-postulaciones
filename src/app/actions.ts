"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { validarPostulacion, type ResultadoValidacion } from "@/lib/postulaciones";

export type EstadoFormulario = {
  errores?: Extract<ResultadoValidacion, { ok: false }>["errores"];
};

export async function crearPostulacion(
  _estadoPrevio: EstadoFormulario,
  formData: FormData,
): Promise<EstadoFormulario> {
  const resultado = validarPostulacion(formData);
  if (!resultado.ok) return { errores: resultado.errores };

  await prisma.postulacion.create({ data: resultado.datos });
  revalidatePath("/");
  redirect("/");
}

export async function editarPostulacion(
  id: string,
  _estadoPrevio: EstadoFormulario,
  formData: FormData,
): Promise<EstadoFormulario> {
  const resultado = validarPostulacion(formData);
  if (!resultado.ok) return { errores: resultado.errores };

  // En la edición, un campo vaciado tiene que quedar vacío: undefined en
  // Prisma significa "no tocar", por eso lo pasamos a null.
  const { link, notas, ...resto } = resultado.datos;
  await prisma.postulacion.update({
    where: { id },
    data: { ...resto, link: link ?? null, notas: notas ?? null },
  });
  revalidatePath("/");
  redirect("/");
}

export async function borrarPostulacion(id: string) {
  await prisma.postulacion.delete({ where: { id } });
  revalidatePath("/");
}
