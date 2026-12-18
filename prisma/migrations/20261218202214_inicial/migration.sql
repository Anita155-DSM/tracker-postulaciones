-- CreateEnum
CREATE TYPE "Estado" AS ENUM ('POR_POSTULAR', 'POSTULADA', 'ENTREVISTA', 'OFERTA', 'RECHAZADA');

-- CreateTable
CREATE TABLE "Postulacion" (
    "id" TEXT NOT NULL,
    "empresa" TEXT NOT NULL,
    "puesto" TEXT NOT NULL,
    "link" TEXT,
    "estado" "Estado" NOT NULL DEFAULT 'POSTULADA',
    "notas" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Postulacion_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Postulacion_estado_idx" ON "Postulacion"("estado");
