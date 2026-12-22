import Ornament from "@/components/Ornament";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Achievements",
  description:
    "Achievements of Kathak dancer Muskan Nagpal: Doordarshan B High Grade artist, CCRT National Scholarship awardee, SPIC MACAY empanelled, with performances at TEDx, IIT Madras and Amrit Utsav.",
  path: "/achievements",
});

const ACHIEVEMENTS = [
  { k: "Stage", t: "Over 19 years of stage experience" },
  { k: "Teaching", t: "10 years in teaching and choreography" },
  { k: "Doordarshan", t: "Doordarshan B High Grade artist" },
  { k: "CCRT", t: "CCRT National Scholarship awardee" },
  { k: "SPIC MACAY", t: "Empanelled with SPIC MACAY" },
  { k: "Sahitya Kala Parishad", t: "Empanelled with Sahitya Kala Parishad" },
  { k: "October 2026", t: "Choreographed and directed Sharad Raas, Jaipur" },
  { k: "November 2026", t: "Performed at Amrit Utsav 2, Amritsar" },
  { k: "Workshops", t: "SPIC MACAY and Chaturang workshops" },
  { k: "Stages", t: "Appearances at TEDx, IIT Madras, and Sanskriti Sangam 2.0 in Delhi" },
];

export default function AchievementsPage() {
  return (
    <main>
      <article className="subpage wrap">
        <Ornament title="ACHIEVEMENTS" as="h1" />
        <p className="lede">
          Over 19 years of stage experience and 10 years in teaching and choreography.
        </p>
        <div className="achieve-grid">
          {ACHIEVEMENTS.map((item) => (
            <article key={item.t}>
              <span>{item.k}</span>
              <p>{item.t}</p>
            </article>
          ))}
        </div>
      </article>
    </main>
  );
}
