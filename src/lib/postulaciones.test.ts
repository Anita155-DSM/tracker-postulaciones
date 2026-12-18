import { describe, expect, it } from "vitest";
import { leerFiltroEstado, validarPostulacion } from "./postulaciones";

function form(campos: Record<string, string>) {
  const datos = new FormData();
  for (const [clave, valor] of Object.entries(campos)) datos.set(clave, valor);
  return datos;
}

describe("validarPostulacion", () => {
  it("acepta una postulación completa", () => {
    const resultado = validarPostulacion(
      form({
        empresa: " Acme ",
        puesto: "Junior Full Stack",
        link: "https://acme.example/empleos/1",
        estado: "ENTREVISTA",
        notas: "Llamar el lunes",
      }),
    );
    expect(resultado).toEqual({
      ok: true,
      datos: {
        empresa: "Acme",
        puesto: "Junior Full Stack",
        link: "https://acme.example/empleos/1",
        estado: "ENTREVISTA",
        notas: "Llamar el lunes",
      },
    });
  });

  it("deja link y notas vacíos como undefined", () => {
    const resultado = validarPostulacion(
      form({ empresa: "Acme", puesto: "Dev", link: "", estado: "POSTULADA", notas: "  " }),
    );
    expect(resultado.ok).toBe(true);
    if (resultado.ok) {
      expect(resultado.datos.link).toBeUndefined();
      expect(resultado.datos.notas).toBeUndefined();
    }
  });

  it("marca los campos obligatorios que faltan", () => {
    const resultado = validarPostulacion(form({ empresa: "", puesto: "", estado: "POSTULADA" }));
    expect(resultado).toEqual({
      ok: false,
      errores: {
        empresa: "La empresa es obligatoria",
        puesto: "El puesto es obligatorio",
      },
    });
  });

  it("rechaza un link que no es URL y un estado inventado", () => {
    const resultado = validarPostulacion(
      form({ empresa: "Acme", puesto: "Dev", link: "no-es-url", estado: "CONTRATADA" }),
    );
    expect(resultado.ok).toBe(false);
    if (!resultado.ok) {
      expect(resultado.errores.link).toBe("El link tiene que ser una URL válida");
      expect(resultado.errores.estado).toBe("Estado inválido");
    }
  });
});

describe("leerFiltroEstado", () => {
  it("devuelve el estado si es válido", () => {
    expect(leerFiltroEstado("OFERTA")).toBe("OFERTA");
  });

  it("toma el primer valor si viene repetido", () => {
    expect(leerFiltroEstado(["RECHAZADA", "OFERTA"])).toBe("RECHAZADA");
  });

  it("devuelve undefined si no hay filtro o es inválido", () => {
    expect(leerFiltroEstado(undefined)).toBeUndefined();
    expect(leerFiltroEstado("cualquiera")).toBeUndefined();
  });
});
