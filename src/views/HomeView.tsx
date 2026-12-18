import Link from "next/link";
import { HeroVideo } from "@/components/home/HeroVideo";
import { QuickForm } from "@/components/forms/QuickForm";
import { MapPreview } from "@/components/ui/MapPreview";
import { Arrow } from "@/components/ui/Icons";
import { ServiceList } from "@/components/home/ServiceList";
import { ValueGrid } from "@/components/home/ValueGrid";
import { StepsTimeline } from "@/components/home/StepsTimeline";
import { CLIENTS } from "@/content/jobs";
import { gallery } from "@/content/gallery";
import { dict } from "@/i18n/dict";
import { path, type Lang } from "@/i18n/routes";
import { asset, SITE } from "@/lib/site";
import { delay } from "@/lib/motion";
import { ICONS, LineIcon } from "@/components/home/LineIcons";
import s from "@/components/home/Home.module.scss";

export function HomeView({ lang }: { lang: Lang }) {
  const d = dict(lang);
  const h = d.home;
  return (
    <main>
      <section className={`blk ${s.hero}`} aria-label={h.heroAria} data-io>
        <picture>
          <source media="(min-width:1024px)" srcSet={asset("/media/hero-wide-poster.jpg")} />
          <img className={s.media} src={asset("/media/hero-poster.jpg")} alt="" />
        </picture>
        <HeroVideo />
        <div className={s.heroTxt}>
          <h1>
            {h.headline.split(" ").map((w, i) => (
              <span key={i}>
                <span className="w">
                  <span style={delay(i, 0.15, 0.06)}>{w}</span>
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className="lead rv" style={delay(0, 0.55)}>
            {h.sub}
          </p>
          <div className={`${s.heroRow} rv`} style={delay(1, 0.55)}>
            <Link className="btn btn-p" href={path(lang, "contact")}>
              {d.nav.cta}
            </Link>
            <Link className="btn btn-o" href={path(lang, "services")}>
              {h.ctaServices}
            </Link>
          </div>
        </div>
      </section>

      <section className={`flow pad ${s.split} ${s.clients}`} aria-labelledby="h-tray">
        <div className={s.hd} data-io>
          <span className="eyebrow rv">{h.trackEyebrow}</span>
          <h2 id="h-tray" className="rv" style={delay(0)}>
            {h.trackTitle}
          </h2>
        </div>
        <ul className={s.logos} aria-label={h.clients} data-io>
          {CLIENTS.map((c, i) => (
            <li key={c.src} className="rv rv-s" style={delay(i)}>
              <img src={asset(c.src)} alt={c.alt} />
            </li>
          ))}
        </ul>
        <ul className={s.pillars} data-io>
          {h.pillars.map((p, i) => (
            <li key={p.t} className="rv" style={delay(i, 0.1, 0.12)}>
              <span className={s.vIcon}>
                <LineIcon d={ICONS[p.i]} />
              </span>
              <h3>{p.t}</h3>
            </li>
          ))}
        </ul>
        <p className={`${s.motto} rv`} data-io>
          {h.motto}
        </p>
      </section>

      <section className={`flow pad ${s.split} ${s.services}`} aria-labelledby="h-svc">
        <div className={s.hd} data-io>
          <h2 id="h-svc" className="rv" style={delay(0)}>
            {h.servicesTitle}
          </h2>
        </div>
        <ServiceList />
        <Link className={`btn btn-o ${s.svcMore}`} href={path(lang, "services")}>
          {h.allServices}
        </Link>
      </section>

      <section className={`flow ${s.dark} ${s.safety}`} aria-labelledby="h-safe">
        <img
          className={s.safetyImg}
          src={asset("/media/cocinera.jpg")}
          alt={h.safetyImgAlt}
        />
        <div className={`pad ${s.safetyTxt}`}>
          <div className={s.hd} data-io>
            <span className="eyebrow rv">{h.safetyEyebrow}</span>
            <h2 id="h-safe" className="rv" style={delay(0)}>
              {h.safetyTitle}
            </h2>
          </div>
          <ul className={s.checks} aria-label={h.practicesAria} data-io>
            {h.practices.map((x, i) => (
              <li key={x} className="rv" style={delay(i, 0.05, 0.05)}>
                {x}
              </li>
            ))}
          </ul>
          <div className={`${s.iso} rv`} data-io>
            <b>ISO 22000</b>
            <p>{h.iso}</p>
          </div>
        </div>
      </section>

      <section className={`flow pad ${s.value}`} aria-labelledby="h-val">
        <div className={s.hd} data-io>
          <span className="eyebrow rv">{h.valueEyebrow}</span>
          <h2 id="h-val" className="rv" style={delay(0)}>
            {h.valueTitle}
          </h2>
        </div>
        <ValueGrid />
      </section>

      <section className={`flow pad ${s.stepsBlk}`} aria-labelledby="h-steps">
        <div className={s.hd} data-io>
          <h2 id="h-steps" className="rv" style={delay(0)}>
            {h.stepsTitle}
          </h2>
        </div>
        <StepsTimeline />
        <Link className={`btn btn-p ${s.stepsCta}`} href={path(lang, "contact")}>
          {h.visitCta}
        </Link>
      </section>

      <section className={`flow ${s.galBlk}`} aria-labelledby="h-exp">
        <div className={`pad ${s.hd}`} data-io>
          <span className="eyebrow rv">{h.expEyebrow}</span>
          <h2 id="h-exp" className="rv" style={delay(0)}>
            {h.expTitle}
          </h2>
          <Link className={`${s.textLink} rv`} style={delay(1)} href={path(lang, "gallery")}>
            {h.expLink} <Arrow />
          </Link>
        </div>
        <div className={s.gal} data-io>
          {gallery(lang).slice(0, 4).map((g, i) => (
            <figure key={g.src} style={delay(i, 0, 0.12)}>
              <img src={asset(g.src)} alt={g.alt} style={{ objectPosition: g.pos, ...delay(i, 0, 0.12) }} />
              <figcaption>{g.cap}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={`flow pad ${s.dark} ${s.split} ${s.cta}`} aria-labelledby="h-cta">
        <div className={s.hd} data-io>
          <span className="eyebrow rv">{h.ctaEyebrow}</span>
          <h2 id="h-cta" className="rv" style={delay(0)}>
            {h.ctaTitle}
          </h2>
        </div>
        <QuickForm className={s.quick} />
      </section>

      <section className={`flow ${s.visit}`} aria-label={h.locationAria}>
        <div className={`${s.vtxt} rv`} data-io>
          <h2>{h.visitTitle}</h2>
          <p className="lead">
            {SITE.address.street}
            <br />
            {SITE.address.area}
          </p>
          <p className={s.hours}>
            {d.hours} · {SITE.phone}
          </p>
          <a className="btn btn-o" href={SITE.mapsUrl} target="_blank" rel="noopener">
            {d.map.directions}
          </a>
        </div>
        <MapPreview />
      </section>
    </main>
  );
}
