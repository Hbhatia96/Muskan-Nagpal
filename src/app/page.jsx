import Image from "next/image";
import Link from "next/link";
import GalleryCarousel from "@/components/GalleryCarousel";
import GalleryModal from "@/components/GalleryModal";
import { Icon, Lines } from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import { IMG, pageMetadata, siteJsonLd } from "@/lib/site";

export const metadata = pageMetadata({ path: "/" });

const JOIN_CLASSES_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSerE8Q5DGsTpBwKMvXfKLeCE3K2AtcEgVSbK4LnKVEtsoDm2A/viewform";

const CREDENTIALS = [
  { icon: "cred-dd-artist.svg", w: 30, h: 25, lines: ["DD ARTIST"] },
  { icon: "cred-lotus-crown.svg", w: 27, h: 20, boxH: 22, lines: ["SPIC MACAY EMPANELLED"] },
  { icon: "cred-graduation-cap.svg", w: 27, h: 19, lines: ["CCRT SCHOLAR"] },
  { icon: "cred-diya.svg", w: 21.1724, h: 25.6093, lines: ["FOUNDER OF", "@ARTISTICSOULS_KALANJALI"] },
];

const SERVICES = [
  { name: "CLASSES", icon: "service-classes.svg", w: 39.6432, h: 51.625, lines: ["Nurturing talent with", "in-depth training."] },
  { name: "PERFORMANCES", icon: "service-performances.svg", w: 37.3837, h: 45.1775, lines: ["Bringing stories to life", "through dance."] },
  { name: "CHOREOGRAPHY", icon: "service-choreography.svg", w: 32.8565, h: 48.0994, lines: ["Creating movements", "that speak."], wide: true },
  { name: "SHOOTS", icon: "service-shoots.svg", w: 44.1, h: 37.4, lines: ["Conceptual shoots", "with elegance."] },
  { name: "JUDGING", icon: "trophy.svg", w: 38.8, h: 38.8, lines: ["Honored to judge", "various platforms."] },
];

const STATS = [
  { icon: "stat-star.svg", w: 43, h: 43, value: "100+", lines: ["PERFORMED AT", "PRESTIGIOUS STAGES"] },
  { icon: "stat-students.svg", w: 43, h: 43, value: "200+", lines: ["TRAINED", "STUDENTS"] },
  { icon: "stat-medal.svg", w: 50, h: 47, value: "25+", lines: ["JUDGED", "EVENTS / SHOWS"] },
  { icon: "trophy.svg", w: 38.8, h: 38.8, box: 37, value: "10+", lines: ["YEARS OF", "EXPERIENCE"] },
];

export default function HomePage() {
  return (
    <main className="mn-main">
      <JsonLd data={siteJsonLd()} />

      <div className="mn-stage">
        <span className="mn-parchment" aria-hidden="true">
          <span className="mn-parchment-sheet">
            <Image src={`${IMG}/parchment.jpg`} fill loading="eager" alt="" />
          </span>
        </span>

        <div className="mn-top" id="home">
          <section className="mn-hero" aria-label="Introduction">
            <div className="mn-hero-copy">
              <p className="mn-eyebrow">KATHAK DANCER | CHOREOGRAPHER</p>
              <h1 className="mn-name">
                Muskan
                <br />
                Nagpal
              </h1>
              <p className="mn-tagline">Grace. Rhythm. Expression.</p>
              <Icon className="mn-tagline-rule" file="rule-diamond-hero.svg" w={249} h={10} />

              <ul className="mn-creds">
                {CREDENTIALS.map((cred) => (
                  <li key={cred.icon}>
                    <span className="mn-cred-icon" style={cred.boxH ? { height: cred.boxH } : undefined}>
                      <Icon file={cred.icon} w={cred.w} h={cred.h} />
                    </span>
                    <span>
                      <Lines lines={cred.lines} />
                    </span>
                  </li>
                ))}
              </ul>

              <Link className="mn-btn mn-btn-explore" href="/about">
                EXPLORE MY JOURNEY
                <span className="mn-explore-arrow">
                  <Icon file="arrow-explore.svg" w={13.1042} h={9.5625} />
                </span>
              </Link>
            </div>

            <div className="mn-hero-visual">
              <div className="mn-painted-circle">
                <Image className="mn-brush" src={`${IMG}/brush-circle.png`} width={384} height={360} loading="eager" alt="" />
                <div className="mn-mandala">
                  <Image src={`${IMG}/mandala-gold.png`} width={795} height={1024} loading="eager" alt="" />
                </div>
              </div>
              <Image
                className="mn-portrait"
                src={`${IMG}/portrait-full.png`}
                width={845}
                height={1021}
                preload
                fetchPriority="high"
                alt="Muskan Nagpal dancing Kathak in a red skirt and gold dupatta"
              />
            </div>

            <figure className="mn-quote">
              <Icon file="quote-mark.svg" w={33} h={28} />
              <blockquote>Dancing is not just my passion, it’s my way of expressing the unspoken.</blockquote>
              <div className="mn-quote-rule" aria-hidden="true">
                <img className="mn-quote-rule-line" src={`${IMG}/quote-rule-line.svg`} fetchPriority="low" alt="" />
                <Icon file="quote-rule-diamond-outer.svg" w={16.9282} h={16.6006} />
                <Icon file="quote-rule-diamond-inner.svg" w={7.75} h={7.6} />
              </div>
            </figure>
          </section>
        </div>

        <section className="mn-what" id="what" aria-labelledby="mn-what-title">
          <div className="mn-section-title">
            <span className="mn-heading-rule">
              <span className="mn-rule-line" />
              <Icon file="diamond.svg" w={8} h={8} />
            </span>
            <h2 id="mn-what-title">WHAT I DO</h2>
            <span className="mn-heading-rule">
              <Icon file="diamond.svg" w={8} h={8} />
              <span className="mn-rule-line" />
            </span>
          </div>

          <div className="mn-services">
            {SERVICES.map((service) => (
              <article className="mn-service" key={service.name}>
                <span className={service.wide ? "mn-service-icon is-wide" : "mn-service-icon"}>
                  <Icon file={service.icon} w={service.w} h={service.h} />
                </span>
                <h3>{service.name}</h3>
                <p>
                  <Lines lines={service.lines} />
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <section className="mn-institute" id="institute" aria-labelledby="mn-institute-title">
        <div className="mn-institute-banner">
          <div className="mn-seal">
            <span className="mn-seal-emblem">
              <img src={`${IMG}/seal-emblem.png`} loading="lazy" alt="" />
            </span>
            <p>
              ARTISTICSOULS
              <br />
              KALANJALI
            </p>
            <span className="mn-seal-laurel">
              <Icon file="seal-laurel.svg" w={80.7603} h={23.4978} />
            </span>
          </div>

          <div className="mn-institute-details">
            <div className="mn-institute-copy">
              <h2 id="mn-institute-title">
                ARTISTICSOULS KALANJALI
                <br />
                DANCE INSTITUTE
              </h2>
              <p>
                A space to learn, express and
                <br />
                grow through Kathak.
              </p>
              <a className="mn-btn mn-btn-join" href={JOIN_CLASSES_URL} target="_blank" rel="noopener noreferrer">
                JOIN CLASSES
                <Icon file="arrow-join.svg" w={16} h={16} />
              </a>
            </div>
          </div>

          <div className="mn-institute-photo">
            <Image src={`${IMG}/institute-class.png`} width={381} height={192} alt="Students in a Kathak class at the institute" />
          </div>
        </div>
      </section>

      <section className="mn-gallery" id="gallery" aria-label="Gallery">
        <GalleryCarousel />

        <GalleryModal />
      </section>

      <section className="mn-stats" aria-label="Achievements">
        <div className="mn-stats-card">
          {STATS.map((stat) => (
            <div className="mn-stat" key={stat.value}>
              <span className="mn-stat-icon" style={{ width: stat.box ?? stat.w, height: stat.box ?? stat.h }}>
                <Icon file={stat.icon} w={stat.w} h={stat.h} />
              </span>
              <div>
                <strong>{stat.value}</strong>
                <span>
                  <Lines lines={stat.lines} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
