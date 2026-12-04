import Link from "next/link";
import { HeroVideo } from "@/components/home/HeroVideo";
import { QuickForm } from "@/components/forms/QuickForm";
import { MapPreview } from "@/components/ui/MapPreview";
import { Arrow } from "@/components/ui/Icons";
import { SERVICES } from "@/content/services";
import { CLIENTS } from "@/content/jobs";
import { asset, SITE } from "@/lib/site";
import { delay } from "@/lib/motion";
import s from "@/components/home/Home.module.scss";

const HEADLINE = "Servicio de comedor industrial para empresas en La Laguna.";

const SAFETY = [
  { t: "PEPS", d: "Lo que entra primero se usa primero, para mantener la frescura de los insumos." },
  { t: "Control de contaminación cruzada", d: "Áreas y utensilios separados por tipo de alimento." },
  { t: "Personal capacitado", d: "Formación en manejo de alimentos y servicio al cliente." },
];

// Pasos sujetos a validación con TriComedor.
const STEPS = [
  { t: "Visita", d: "Conocemos sus instalaciones, turnos y número de comensales." },
  { t: "Propuesta", d: "Menú, personal y equipo necesarios, con costo por servicio." },
  { t: "Arranque", d: "Instalamos, capacitamos y comenzamos a servir." },
  { t: "Seguimiento", d: "Revisamos calidad y satisfacción con su equipo de forma periódica." },
];

const GALLERY = [
  { src: "/media/chilaquiles.jpg", alt: "Chilaquiles con queso en charola de la línea de servicio", cap: "Desayuno" },
  { src: "/media/calabacitas.jpg", alt: "Calabacitas gratinadas con jalapeño", cap: "Guarnición" },
  { src: "/media/fruta.jpg", alt: "Charola de fruta picada", cap: "Fruta del día" },
  { src: "/media/aguas.jpg", alt: "Dispensador de aguas frescas", cap: "Aguas frescas", pos: "60% 60%" },
];

export default function Home() {
  return (
    <main>
      <section className={`blk ${s.hero}`} aria-label="Presentación" data-io>
        <picture>
          <source media="(min-width:1024px)" srcSet={asset("/media/hero-wide-poster.jpg")} />
          <img className={s.media} src={asset("/media/hero-poster.jpg")} alt="" />
        </picture>
        <HeroVideo />
        <div className={s.heroTxt}>
          <h1>
            {HEADLINE.split(" ").map((w, i) => (
              <span key={i}>
                <span className="w">
                  <span style={delay(i, 0.15, 0.06)}>{w}</span>
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className="lead rv" style={delay(0, 0.55)}>
            Menú, personal, inocuidad y equipo en un mismo servicio, para plantas, hospitales, escuelas y oficinas.
          </p>
          <div className={`${s.heroRow} rv`} style={delay(1, 0.55)}>
            <Link className="btn btn-p" href="/contacto/">
              Solicitar propuesta
            </Link>
            <a className="btn btn-o" href={SITE.phoneHref}>
              Llamar
            </a>
          </div>
        </div>
      </section>

      <section className={`blk pad ${s.split} ${s.clients}`} aria-label="Clientes" data-io>
        <h2 className="rv" style={delay(0)}>
          Empresas e instituciones de La Laguna confían en nosotros la alimentación de su personal.
        </h2>
        <p className="lead rv" style={delay(1)}>
          Atendemos operaciones de distintos tamaños y horarios, con el mismo estándar de servicio.
        </p>
        <ul className={s.logos} aria-label="Clientes">
          {CLIENTS.map((c, i) => (
            <li key={c.src} className="rv rv-s" style={delay(i + 2)}>
              <img src={asset(c.src)} alt={c.alt} />
            </li>
          ))}
        </ul>
      </section>

      <section className={`blk pad ${s.split} ${s.services}`} aria-label="Servicios" data-io>
        <h2 className="rv" style={delay(0)}>
          Servicios
        </h2>
        <p className="lead rv" style={delay(1)}>
          Un proveedor para toda la alimentación de su operación.
        </p>
        <ul className={s.svc}>
          {SERVICES.map((sv, i) => (
            <li key={sv.title} className="rv" style={delay(i + 2)}>
              <Link href="/servicios/">
                <b>{sv.title}</b>
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
        <Link className={`btn btn-o rv ${s.svcMore}`} style={delay(8)} href="/servicios/">
          Ver todos los servicios
        </Link>
      </section>

      <section className={`blk ${s.dark} ${s.safety}`} aria-label="Inocuidad" data-io>
        <img
          className={s.safetyImg}
          src={asset("/media/cocinera.jpg")}
          alt="Cocinera de TriComedor con cofia y cubrebocas en la línea de servicio"
        />
        <div className={`pad ${s.safetyTxt}`}>
          <h2 className="rv" style={delay(0)}>
            Inocuidad como parte de la operación diaria.
          </h2>
          <dl>
            {SAFETY.map((x, i) => (
              <div key={x.t} className="rv" style={delay(i + 1)}>
                <dt>{x.t}</dt>
                <dd>{x.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={`blk pad ${s.stepsBlk}`} aria-label="Cómo trabajamos" data-io>
        <h2 className="rv" style={delay(0)}>
          Cómo trabajamos
        </h2>
        <p className="lead rv" style={delay(1)}>
          Del primer contacto al servicio en marcha.
        </p>
        <ol className={s.steps}>
          {STEPS.map((x, i) => (
            <li
              key={x.t}
              className="rv"
              style={{ ...delay(i + 2), ["--d2" as string]: `${(0.1 + (i + 2) * 0.07 + 0.25).toFixed(2)}s` }}
            >
              <h3>{x.t}</h3>
              <p>{x.d}</p>
            </li>
          ))}
        </ol>
        <Link className={`btn btn-p rv ${s.stepsCta}`} style={delay(6)} href="/contacto/">
          Agendar una visita
        </Link>
      </section>

      <section className={`blk ${s.galBlk}`} aria-label="De nuestra cocina">
        <div className="pad">
          <h2>De nuestra cocina</h2>
        </div>
        <div className={s.gal} data-io>
          {GALLERY.map((g, i) => (
            <figure key={g.src} style={delay(i, 0, 0.12)}>
              <img src={asset(g.src)} alt={g.alt} style={{ objectPosition: g.pos, ...delay(i, 0, 0.12) }} />
              <figcaption>{g.cap}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={`blk pad ${s.dark} ${s.split} ${s.cta}`} aria-label="Solicitar propuesta" data-io>
        <h2 className="rv" style={delay(0)}>
          Solicite una propuesta para su comedor.
        </h2>
        <p className="lead rv" style={delay(1)}>
          Tres datos y lo contactamos en horario de oficina.
        </p>
        <QuickForm className={s.quick} />
      </section>

      <section className={s.visit} aria-label="Ubicación">
        <div className={`${s.vtxt} rv`} data-io>
          <h2>Visítenos</h2>
          <p className="lead">
            {SITE.address.street}
            <br />
            {SITE.address.area}
          </p>
          <p className={s.hours}>
            {SITE.hours} · {SITE.phone}
          </p>
          <a className="btn btn-o" href={SITE.mapsUrl} target="_blank" rel="noopener">
            Cómo llegar
          </a>
        </div>
        <MapPreview />
      </section>
    </main>
  );
}
