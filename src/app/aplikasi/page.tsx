import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Smartphone } from "lucide-react";

export const metadata: Metadata = {
  title: "Aplikasi HiLaw (Prototipe)",
  description: "Prototipe aplikasi mobile HiLaw untuk Android dan iOS.",
};

// Target of the footer store badges: the app is a mockup and is not published in any store.
export default function Page() {
  return (
    <>
      <div className="page-intro tinted">
        <div className="container">
          <span className="eyebrow">APLIKASI MOBILE · PROTOTIPE</span>
          <h1>HiLaw di genggaman Anda.</h1>
          <p>
            Aplikasi HiLaw untuk Android dan iOS masih berupa prototipe dan
            belum tersedia di Google Play maupun App Store.
          </p>
        </div>
      </div>
      <div className="container section app-prototype">
        <div className="store-preview">
          <Smartphone size={34} />
          <div>
            <strong>Google Play · Android</strong>
            <p>Status: prototipe, belum dirilis.</p>
          </div>
        </div>
        <div className="store-preview">
          <Smartphone size={34} />
          <div>
            <strong>App Store · iOS</strong>
            <p>Status: prototipe, belum dirilis.</p>
          </div>
        </div>
        <p>
          Semua fitur, mulai dari chatbot, pencarian pengacara, konsultasi chat,
          hingga top up Poin, sudah bisa dicoba lewat versi web yang juga
          nyaman dibuka di ponsel.
        </p>
        <div className="button-row">
          <Link className="button" href="/lawyers">
            Coba versi web <ArrowRight size={17} />
          </Link>
          <Link className="button outline" href="/chatbot">
            Tanya HiLaw Assistant
          </Link>
        </div>
      </div>
    </>
  );
}
