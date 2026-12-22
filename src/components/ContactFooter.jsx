import Image from "next/image";
import { Icon } from "@/components/Icon";
import { IMG, SITE } from "@/lib/site";

export default function ContactFooter() {
  return (
    <footer className="mn-contact" id="contact">
      <span className="mn-footer-lotus" aria-hidden="true">
        <Image src={`${IMG}/footer-lotus.png`} width={1808} height={704} alt="" />
      </span>
      <div className="mn-contact-info">
        <div className="mn-contact-col">
          <h2 className="mn-contact-label">LET&apos;S CONNECT</h2>
          <a href={SITE.instagram} target="_blank" rel="noreferrer">
            <Icon file="icon-instagram.svg" w={16} h={16} />
            muskannagpal15
          </a>
          <a href={SITE.instituteInstagram} target="_blank" rel="noreferrer">
            <Icon file="icon-instagram.svg" w={16} h={16} />
            @artisticsouls_kalanjali
          </a>
        </div>
        <div className="mn-contact-col">
          <h2 className="mn-contact-label">BOOKINGS &amp; INQUIRIES</h2>
          <a href={`https://wa.me/${SITE.phone.slice(1)}`} target="_blank" rel="noreferrer">
            <Icon file="icon-whatsapp.svg" w={16} h={16} />
            +91 79826 09827
          </a>
          <a href={`mailto:${SITE.email}`}>
            <Icon file="icon-email.svg" w={16} h={16} />
            {SITE.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
