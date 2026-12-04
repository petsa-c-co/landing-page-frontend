import { Link } from "react-router";
import { SITE_INFO } from "@/constants/site";
import { revisionMostrada } from "@/site-settings/utils/revision";
import { useServices } from "@/services/hooks/useServices";
import { useSiteSettings } from "@/site-settings/hooks/useSiteSettings";
import { CertificationBand } from "@/components/custom/CertificationBand";
import { useHayNovedades } from "@/news/hooks/useNews";

export const CustomFooter = () => {
  const { data: services } = useServices();
  const { data: siteSettings } = useSiteSettings();
  const certificationMark = siteSettings?.certificationMarkImage;
  const hayNovedades = useHayNovedades();
  const revision = revisionMostrada(siteSettings);

  return (
    <footer className="bg-navy-900 text-navy-100">
      {/* Firma de marca: hilo azul→rojo (los dos colores del logo). */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-sky-500 to-petrogas-red-500"
      />
      {/* Los enlaces a la izquierda y la identificación de la empresa a la
          derecha, en la misma fila. La última columna se mide por su contenido
          (`auto`); entre 1024 y 1279px las dos placas se apilan dentro de ella
          para no comerle el ancho a las columnas de enlaces. En pantallas
          medianas baja a dos columnas y el bloque de logos ocupa la fila
          entera. */}
      <div className="max-w-7xl page-container py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] gap-10">
        <div>
          <h4 className="font-heading uppercase text-sm tracking-wide text-white mb-4">
            Contacto
          </h4>
          <ul className="space-y-2 text-sm text-navy-300">
            <li>{SITE_INFO.address}</li>
            <li>
              {/* Enlazado y no texto plano: la mayoría entra desde el celular
                  y hasta ahora había que copiar el número a mano. Lo que se ve
                  lleva guion; lo que se marca va en E.164. */}
              <a
                href={`tel:${SITE_INFO.phoneE164}`}
                className="hover:text-sky-400"
              >
                {SITE_INFO.phone}
              </a>
            </li>
            <li>{SITE_INFO.email}</li>
          </ul>
          {/* Primer enlace a una red social del sitio público, en placa
              redonda y sin texto: así queda lugar para sumar otras redes al
              lado sin rehacer el bloque.

              Sin texto a la vista, el nombre accesible lo tiene que dar el
              `aria-label`, o un lector de pantalla anuncia "enlace" a secas.
              El `title` es para el mouse: al pasar por arriba aclara adónde
              lleva, que es lo que el texto hacía antes.

              El dibujo NO es el de lucide (contorno) sino la marca oficial,
              rellena, que es la que pide el manual de LinkedIn. Va inline y no
              como componente aparte porque es el único ícono de marca del
              sitio; si aparece una segunda red, esto se muda a su propio
              archivo. */}
          <a
            href={SITE_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Seguinos en LinkedIn"
            title="Seguinos en LinkedIn"
            className="mt-5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy-800 text-white transition-colors hover:bg-sky-500"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="h-[18px] w-[18px]"
            >
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
            </svg>
          </a>
        </div>
        <div>
          <h4 className="font-heading uppercase text-sm tracking-wide text-white mb-4">
            Servicios
          </h4>
          <ul className="space-y-2 text-sm text-navy-300">
            {services?.map((service) => (
              <li key={service.id}>
                <Link
                  to={`/servicios/${service.slug}`}
                  className="hover:text-sky-400"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-heading uppercase text-sm tracking-wide text-white mb-4">
            Empresa
          </h4>
          <ul className="space-y-2 text-sm text-navy-300">
            <li>
              <Link to="/nosotros" className="hover:text-sky-400">
                Nosotros
              </Link>
            </li>
            <li>
              <Link to="/certificaciones" className="hover:text-sky-400">
                Certificaciones
              </Link>
            </li>
            <li>
              <Link to="/rrhh" className="hover:text-sky-400">
                R.R.H.H.
              </Link>
            </li>
            {/* Va acá y no en Servicios: es una acción de RRHH, no algo que la
                empresa le preste a un cliente. */}
            <li>
              <Link to="/trabaja-con-nosotros" className="hover:text-sky-400">
                Trabajá con Nosotros
              </Link>
            </li>
            {/* Mismo criterio que el menú de arriba: no se ofrece la sección
                mientras esté vacía. */}
            {hayNovedades !== false && (
              <li>
                <Link to="/novedades-y-prensa" className="hover:text-sky-400">
                  Novedades y Prensa
                </Link>
              </li>
            )}
          </ul>
        </div>

        <CertificationBand
          markImage={certificationMark}
          scopeText={siteSettings?.certificationScopeText}
          className="md:col-span-2 lg:col-span-1"
        />
      </div>
      <div className="border-t border-navy-800">
        <div className="max-w-7xl page-container py-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-navy-400">
          <p>© Copyright 2022 - 2026 | Petrogas S.A | All Rights Reserved</p>
          <div className="flex items-center gap-4">
            <Link to="/privacidad" className="hover:text-sky-400">
              Aviso de Privacidad
            </Link>
            {/* Puede tardar hasta 5 minutos en reflejar un cambio: el
                endpoint se sirve con max-age=300. Es esperado. */}
            <span className="tabular-nums">
              Rev. {revision.numero} · {revision.fecha}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
