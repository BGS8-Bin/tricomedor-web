import Link from "next/link";
import { asset, PREVIEW, SITE } from "@/lib/site";
import { CookiePrefsLink } from "./CookieConsent";
import s from "./Footer.module.scss";

export function Footer() {
  return (
    <footer className={s.ftr}>
      <img className={s.logo} src={asset("/media/wordmark.png")} alt="TriComedor" width={140} height={25} />
      <div className={s.cols}>
        <div>
          <h3>Contacto</h3>
          <p>
            <a href={SITE.phoneHref}>{SITE.phone}</a>
            <br />
            {SITE.email}
            <br />
            {SITE.hours}
          </p>
        </div>
        <div>
          <h3>Oficinas</h3>
          <p>
            {SITE.address.street}
            <br />
            {SITE.address.area}
          </p>
        </div>
        <div>
          <h3>Sitio</h3>
          <p>
            <Link href="/servicios/">Servicios</Link> · <Link href="/galeria/">Galería</Link> ·{" "}
            <Link href="/vacantes/">Vacantes</Link> ·{" "}
            <Link href="/contacto/">Contacto</Link> · <Link href="/preguntas-frecuentes/">Preguntas frecuentes</Link>
          </p>
        </div>
      </div>
      <p className={s.legal}>
        © {new Date().getFullYear()} TriComedor · <Link href="/aviso-de-privacidad/">Aviso de privacidad</Link> ·{" "}
        <CookiePrefsLink className={s.linkBtn} />
        {PREVIEW && (
          <>
            <br />
            Vista previa para revisión: los formularios aún no envían; fotos y logotipos sujetos a autorización.
          </>
        )}
      </p>
    </footer>
  );
}
