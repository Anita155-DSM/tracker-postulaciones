import { crearPostulacion } from "@/app/actions";
import { FormularioPostulacion } from "@/components/FormularioPostulacion";

export default function NuevaPostulacion() {
  return (
    <main className="mx-auto max-w-xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-semibold">Nueva postulación</h1>
      <FormularioPostulacion accion={crearPostulacion} textoBoton="Guardar" />
    </main>
  );
}
