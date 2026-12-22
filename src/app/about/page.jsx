import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import Ornament from "@/components/Ornament";
import { pageMetadata, profilePageJsonLd, SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About",
  description:
    "About Muskan Nagpal: Lucknow Gharana Kathak dancer trained at Kathak Kendra, New Delhi, with 19+ years on stage, Doordarshan B High Grade artist and founder of ArtisticSouls Kalanjali.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main>
      <JsonLd data={profilePageJsonLd()} />
      <article className="subpage wrap">
        <Ornament title="ABOUT" />
        <div className="about-grid">
          <figure className="about-portrait">
            <Image
              src="/images/glimpse-2.jpg"
              width={3010}
              height={4013}
              preload
              alt="Portrait of Muskan Nagpal in a purple and ivory Kathak costume"
            />
          </figure>
          <div className="about-copy">
            <p className="eyebrow">DELHI · LUCKNOW GHARANA</p>
            <h1>Muskan Nagpal</h1>
            <p>
              Muskan Nagpal is a Delhi-based Kathak dancer, choreographer, and educator. Instagram{" "}
              <a href={SITE.instagram} target="_blank" rel="noreferrer">
                @muskannagpal15
              </a>
              .
            </p>
            <p>
              She is the founder of Kalanjali / ArtisticSouls Kalanjali Institute of Dance (
              <a href={SITE.instituteInstagram} target="_blank" rel="noreferrer">
                @artisticsouls_kalanjali
              </a>
              ), GTB Nagar, Delhi.
            </p>
            <p>Lucknow Gharana. Focus: abhinaya, tala, nritta, navarasa.</p>
            <p>
              Trained at Kathak Kendra, New Delhi, under Pt. Jai Kishan Maharaj ji and Guru Rani Khanam ji.
            </p>
            <p>
              Over 19 years of stage experience and 10 years in teaching and choreography. Doordarshan B High
              Grade artist, CCRT National Scholarship awardee, empanelled with SPIC MACAY and Sahitya Kala Parishad.
            </p>
          </div>
        </div>
        <div className="fact-row">
          <article>
            <h2>Gharana</h2>
            <p>Lucknow Gharana, with a focus on abhinaya, tala, nritta, and navarasa.</p>
          </article>
          <article>
            <h2>Training</h2>
            <p>Kathak Kendra, New Delhi, under Pt. Jai Kishan Maharaj ji and Guru Rani Khanam ji.</p>
          </article>
          <article>
            <h2>Institute</h2>
            <p>ArtisticSouls Kalanjali Institute of Dance, GTB Nagar, Delhi.</p>
          </article>
        </div>
      </article>
    </main>
  );
}
