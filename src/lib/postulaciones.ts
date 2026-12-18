import { z } from "zod";

// Lógica pura (sin base de datos ni Next.js) para poder testearla fácil.

export const ESTADOS = [
  "POR_POSTULAR",
  "POSTULADA",
  "ENTREVISTA",
  "OFERTA",
  "RECHAZADA",
] as const;

export type Estado = (typeof ESTADOS)[number];

export const ETIQUETAS_ESTADO: Record<Estado, string> = {
  POR_POSTULAR: "Por postular",
  POSTULADA: "Postulada",
  ENTREVISTA: "Entrevista",
  OFERTA: "Oferta",
  RECHAZADA: "Rechazada",
};

// Convierte "" en undefined para que los campos opcionales vacíos no se guarden.
const textoOpcional = z
  .string()
  .trim()
  .transform((valor) => (valor === "" ? undefined : valor))
  .optional();

export const esquemaPostulacion = z.object({
  empresa: z.string().trim().min(1, "La empresa es obligatoria"),
  puesto: z.string().trim().min(1, "El puesto es obligatorio"),
  link: textoOpcional.pipe(
    z.url({ message: "El link tiene que ser una URL válida" }).optional(),
  ),
  estado: z.enum(ESTADOS, { message: "Estado inválido" }),
  notas: textoOpcional,
});

export type DatosPostulacion = z.infer<typeof esquemaPostulacion>;

export type ResultadoValidacion =
  | { ok: true; datos: DatosPostulacion }
  | { ok: false; errores: Partial<Record<keyof DatosPostulacion, string>> };

export function validarPostulacion(formData: FormData): ResultadoValidacion {
  const resultado = esquemaPostulacion.safeParse({
    empresa: formData.get("empresa") ?? "",
    puesto: formData.get("puesto") ?? "",
    link: formData.get("link") ?? "",
    estado: formData.get("estado") ?? "",
    notas: formData.get("notas") ?? "",
  });

  if (resultado.success) {
    return { ok: true, datos: resultado.data };
  }

  const errores: Partial<Record<keyof DatosPostulacion, string>> = {};
  for (const issue of resultado.error.issues) {
    const campo = issue.path[0] as keyof DatosPostulacion;
    errores[campo] ??= issue.message;
  }
  return { ok: false, errores };
}

// Lee el filtro de la URL (?estado=ENTREVISTA). Si no es un estado válido,
// devuelve undefined, que significa "mostrar todas".
export function leerFiltroEstado(
  valor: string | string[] | undefined,
): Estado | undefined {
  const texto = Array.isArray(valor) ? valor[0] : valor;
  return ESTADOS.find((estado) => estado === texto);
}
