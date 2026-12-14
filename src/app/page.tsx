import Link from "next/link";
import { HeroVideo } from "@/components/home/HeroVideo";
import { QuickForm } from "@/components/forms/QuickForm";
import { MapPreview } from "@/components/ui/MapPreview";
import { Arrow } from "@/components/ui/Icons";
import { SERVICES } from "@/content/services";
import { CLIENTS } from "@/content/jobs";
import { GALLERY } from "@/content/gallery";
import { asset, SITE } from "@/lib/site";
import { delay } from "@/lib/motion";
import s from "@/components/home/Home.module.scss";

const HEADLINE = "Servicio de comedor industrial para empresas en La Laguna.";

const PILLARS = [
  { t: "Solidez empresarial", d: "Administración, finanzas y cumplimiento." },
  { t: "Excelencia operativa", d: "Gastronomía, infraestructura y personal." },
  { t: "Confianza e inocuidad", d: "Prevención, calidad y mejora continua." },
];

const PRACTICES = [
  "Buenas Prácticas de Manufactura",
  "Control de temperaturas",
  "Gestión de alérgenos",
  "Evaluación de proveedores",
  "Trazabilidad de alimentos",
  "Capacitación continua",
  "Limpieza y desinfección",
  "Sistema de gestión de inocuidad alimentaria",
];

const VALUE = [
  { t: "Inocuidad alimentaria", d: "Procesos orientados a prevenir riesgos y proteger la salud de nuestros comensales." },
  { t: "Solidez administrativa", d: "Planeación financiera, control de costos y gestión eficiente de los recursos." },
  { t: "Capacidad operativa", d: "Organización, infraestructura y personal para atender operaciones de gran volumen." },
  { t: "Cumplimiento normativo", d: "Compromiso con las obligaciones fiscales, laborales, sanitarias y contractuales." },
  { t: "Experiencia gastronómica", d: "Conocimiento técnico en preparación de alimentos y desarrollo de menús." },
  { t: "Atención personalizada", d: "Soluciones diseñadas conforme a las necesidades específicas de cada cliente." },
  { t: "Mejora continua", d: "Evaluación del desempeño, seguimiento de indicadores y optimización de procesos." },
  { t: "Capital humano", d: "Selección, capacitación y supervisión del personal responsable de cada operación." },
];

const STEPS = [
  {
    t: "Diagnóstico de necesidades",
    d: "Analizamos el número de comensales, turnos, instalaciones, presupuesto y expectativas del cliente.",
  },
  { t: "Diseño de la solución", d: "Definimos menús, plantilla de personal, infraestructura, inversión y modelo de servicio." },
  {
    t: "Propuesta técnica y económica",
    d: "Presentamos una solución personalizada, con alcances y condiciones comerciales claramente establecidos.",
  },
  {
    t: "Implementación",
    d: "Coordinamos el equipamiento, contratación, capacitación, abastecimiento y puesta en marcha.",
  },
  { t: "Inicio de operaciones", d: "Supervisamos la apertura y el cumplimiento de los estándares de servicio establecidos." },
  {
    t: "Seguimiento y mejora continua",
    d: "Evaluamos indicadores, satisfacción de comensales, calidad e incidencias para mejorar permanentemente el servicio.",
  },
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
            Diseñamos, implementamos y operamos comedores industriales con altos estándares de calidad, inocuidad y
            eficiencia, adaptándonos a las necesidades de cada organización.
          </p>
          <div className={`${s.heroRow} rv`} style={delay(1, 0.55)}>
            <Link className="btn btn-p" href="/contacto/">
              Solicitar propuesta
            </Link>
            <Link className="btn btn-o" href="/servicios/">
              Conozca nuestros servicios
            </Link>
          </div>
        </div>
      </section>

      <section className={`flow pad ${s.split} ${s.clients}`} aria-labelledby="h-tray">
        <div className={s.hd} data-io>
          <span className="eyebrow rv">Nuestra trayectoria</span>
          <h2 id="h-tray" className="rv" style={delay(0)}>
            Una trayectoria construida sobre la confianza.
          </h2>
          <p className="lead rv" style={delay(1)}>
            La oportunidad de colaborar con organizaciones líderes en sus sectores ha sido parte fundamental de nuestro
            crecimiento, experiencia y evolución empresarial.
          </p>
        </div>
        <ul className={s.logos} aria-label="Clientes" data-io>
          {CLIENTS.map((c, i) => (
            <li key={c.src} className="rv rv-s" style={delay(i)}>
              <img src={asset(c.src)} alt={c.alt} />
            </li>
          ))}
        </ul>
        <ul className={s.pillars} data-io>
          {PILLARS.map((p, i) => (
            <li key={p.t} className="rv" style={delay(i)}>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </li>
          ))}
        </ul>
        <p className={`${s.motto} rv`} data-io>
          Alimentamos a las personas que impulsan grandes empresas.
        </p>
      </section>

      <section className={`flow pad ${s.split} ${s.services}`} aria-labelledby="h-svc">
        <div className={s.hd} data-io>
          <h2 id="h-svc" className="rv" style={delay(0)}>
            Servicios
          </h2>
          <p className="lead rv" style={delay(1)}>
            Soluciones integrales para empresas e instituciones en Torreón y La Laguna.
          </p>
          <Link className={`btn btn-o rv ${s.svcMore}`} style={delay(2)} href="/servicios/">
            Ver todos los servicios
          </Link>
        </div>
        <ul className={s.svc} data-io>
          {SERVICES.map((sv, i) => (
            <li key={sv.title} className="rv" style={delay(i)}>
              <Link href="/servicios/">
                <b>{sv.title}</b>
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={`flow ${s.dark} ${s.safety}`} aria-labelledby="h-safe">
        <img
          className={s.safetyImg}
          src={asset("/media/cocinera.jpg")}
          alt="Cocinera de TriComedor con cofia y cubrebocas en la línea de servicio"
        />
        <div className={`pad ${s.safetyTxt}`}>
          <div className={s.hd} data-io>
            <span className="eyebrow rv">Nuestro compromiso</span>
            <h2 id="h-safe" className="rv" style={delay(0)}>
              La inocuidad no es un complemento. Es parte de nuestra operación.
            </h2>
            <p className="lead rv" style={delay(1)}>
              En TriComedor trabajamos bajo una cultura de prevención, control y mejora continua, orientada a proteger
              la salud de nuestros comensales y fortalecer la confianza de nuestros clientes.
            </p>
          </div>
          <ul className={s.checks} aria-label="Prácticas de inocuidad" data-io>
            {PRACTICES.map((x, i) => (
              <li key={x} className="rv" style={delay(i, 0.05, 0.05)}>
                {x}
              </li>
            ))}
          </ul>
          <div className={`${s.iso} rv`} data-io>
            <h3>Comprometidos con estándares internacionales.</h3>
            <p>
              Actualmente trabajamos en la implementación y certificación de nuestro Sistema de Gestión de Seguridad
              Alimentaria conforme a ISO 22000.
            </p>
          </div>
        </div>
      </section>

      <section className={`flow pad ${s.value}`} aria-labelledby="h-val">
        <div className={s.hd} data-io>
          <span className="eyebrow rv">Nuestra propuesta de valor</span>
          <h2 id="h-val" className="rv" style={delay(0)}>
            Mucho más que un comedor industrial.
          </h2>
          <p className="lead rv" style={delay(1)}>
            Integramos experiencia administrativa, comercial y gastronómica para ofrecer soluciones de alimentación con
            una visión empresarial.
          </p>
        </div>
        <dl className={s.valueList} data-io>
          {VALUE.map((x, i) => (
            <div key={x.t} className="rv" style={delay(i, 0.05, 0.05)}>
              <dt>{x.t}</dt>
              <dd>{x.d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`flow pad ${s.stepsBlk}`} aria-labelledby="h-steps">
        <div className={s.hd} data-io>
          <h2 id="h-steps" className="rv" style={delay(0)}>
            De la planeación a la operación.
          </h2>
          <p className="lead rv" style={delay(1)}>
            Una metodología estructurada para cada nuevo proyecto.
          </p>
        </div>
        <ol className={s.steps} data-io>
          {STEPS.map((x, i) => (
            <li
              key={x.t}
              className="rv"
              style={{ ...delay(i), ["--d2" as string]: `${(0.1 + i * 0.07 + 0.25).toFixed(2)}s` }}
            >
              <h3>{x.t}</h3>
              <p>{x.d}</p>
            </li>
          ))}
        </ol>
        <Link className={`btn btn-p ${s.stepsCta}`} href="/contacto/">
          Agendar una visita
        </Link>
      </section>

      <section className={`flow ${s.galBlk}`} aria-labelledby="h-exp">
        <div className={`pad ${s.hd}`} data-io>
          <span className="eyebrow rv">Experiencia en acción</span>
          <h2 id="h-exp" className="rv" style={delay(0)}>
            Grandes operaciones. Grandes responsabilidades.
          </h2>
          <p className="lead rv" style={delay(1)}>
            Cada proyecto representa una oportunidad para demostrar nuestra capacidad de planeación, organización y
            ejecución.
          </p>
          <p className="lead rv" style={delay(2)}>
            Desde la operación diaria de comedores industriales hasta la coordinación de eventos empresariales de gran
            escala, trabajamos para responder a las exigencias de nuestros clientes con profesionalismo, compromiso y
            eficiencia.
          </p>
          <Link className={`${s.textLink} rv`} style={delay(3)} href="/galeria/">
            Conozca nuestra experiencia <Arrow />
          </Link>
        </div>
        <div className={s.gal} data-io>
          {GALLERY.slice(0, 4).map((g, i) => (
            <figure key={g.src} style={delay(i, 0, 0.12)}>
              <img src={asset(g.src)} alt={g.alt} style={{ objectPosition: g.pos, ...delay(i, 0, 0.12) }} />
              <figcaption>{g.cap}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={`flow pad ${s.dark} ${s.split} ${s.cta}`} aria-labelledby="h-cta">
        <div className={s.hd} data-io>
          <span className="eyebrow rv">Construyamos juntos su próximo proyecto</span>
          <h2 id="h-cta" className="rv" style={delay(0)}>
            Su empresa merece un servicio de alimentación a la altura de sus operaciones.
          </h2>
          <p className="lead rv" style={delay(1)}>
            Permítanos conocer las necesidades de su organización y desarrollar una propuesta de alimentación
            industrial diseñada específicamente para su empresa.
          </p>
        </div>
        <QuickForm className={s.quick} />
      </section>

      <section className={`flow ${s.visit}`} aria-label="Ubicación">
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
