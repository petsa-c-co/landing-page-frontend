// Espeja la entidad Certification del backend.
export interface Certification {
  id: string
  // Código/nombre de la norma, ej: "ISO 9001:2015".
  title: string
  // Categoría corta, ej: "Calidad", "Medio Ambiente".
  subtitle: string
  description: string
  // La destacada se muestra en la banda aparte, separada de la grilla. Hoy no
  // hay ninguna marcada: las tres normas vigentes (9001, 14001 y 45001) van
  // todas en la grilla.
  isFeatured: boolean
  logoImage: string | null
  // URL absoluta del certificado en PDF (público), o null si no se cargó.
  certificatePdf: string | null
  sortOrder: number
  // Fecha de envío a la papelera; solo llega con valor en /admin/trash.
  deletedAt: string | null
}
