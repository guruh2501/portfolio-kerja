import { INK } from "../constants";
import { NAMA, RINGKASAN } from "../data/profil";
import TumpukanKarton from "./TumpukanKarton";
import Pita from "./Pita";

export default function Hero() {
  const kata = ["Pengalaman", "kerja", NAMA];
  return (
    <header className="relative overflow-hidden">
      <div
        className="blob absolute -left-16 top-10 h-48 w-48 rounded-full"
        style={{ background: "#4DA8FF", opacity: 0.5 }}
        aria-hidden
      />
      <div
        className="blob absolute right-4 top-0 h-32 w-32 rounded-full"
        style={{ background: "#FF5D47", opacity: 0.45, animationDelay: "2s" }}
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-14 sm:pt-20 lg:grid-cols-2">
        <div>
          <h1 className="font-display text-5xl leading-[1.02] sm:text-7xl">
            {kata.map((k, i) => (
              <span
                key={i}
                className="mr-3 inline-block overflow-hidden align-bottom"
              >
                <span
                  className="word"
                  style={{ animationDelay: `${0.15 + i * 0.18}s` }}
                >
                  {k}
                </span>
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-prose text-lg leading-relaxed">
            {RINGKASAN}
          </p>
          <a
            href="#kerja"
            className="btn mt-8 inline-block border-[3px] px-6 py-3 font-bold"
            style={{ borderColor: INK, background: "#FFD23F" }}
          >
            Lihat perjalananku
          </a>
        </div>
        <TumpukanKarton />
      </div>

      <Pita />
    </header>
  );
}
