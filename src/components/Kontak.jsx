import { INK } from "../constants";
import { EMAIL, WA } from "../data/profil";
import Reveal from "./Reveal";

export default function Kontak() {
  return (
    <footer className="px-5 py-16 text-center">
      <Reveal>
        <h2 className="font-display text-3xl sm:text-5xl">Mau ngobrol atau kerja bareng?</h2>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`https://wa.me/${WA}`}
            target="_blank"
            rel="noreferrer"
            className="btn inline-block border-[3px] px-7 py-3 font-bold"
            style={{ borderColor: INK, background: "#19C2A0" }}
          >
            Chat WhatsApp
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="btn inline-block border-[3px] px-7 py-3 font-bold"
            style={{ borderColor: INK, background: "#FFD23F" }}
          >
            Kirim email
          </a>
        </div>
      </Reveal>
    </footer>
  );
}
