import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Smartphone } from "lucide-react";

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
        {/* Mockup links to the store home pages; HiLaw itself is not listed there yet. */}
        <a
          className="store-preview"
          href="https://play.google.com/store"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Smartphone size={34} />
          <div>
            <strong>Google Play · Android</strong>
            <p>Status: prototipe, belum dirilis.</p>
          </div>
          <ArrowUpRight size={20} aria-hidden="true" />
        </a>
        <a
          className="store-preview"
          href="https://www.apple.com/app-store/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Smartphone size={34} />
          <div>
            <strong>App Store · iOS</strong>
            <p>Status: prototipe, belum dirilis.</p>
          </div>
          <ArrowUpRight size={20} aria-hidden="true" />
        </a>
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
