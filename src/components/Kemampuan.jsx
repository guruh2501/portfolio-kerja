import { INK } from "../constants";
import { KEMAMPUAN } from "../data/profil";
import Reveal from "./Reveal";

export default function Kemampuan() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <Reveal>
        <h2 className="max-w-2xl font-display text-3xl leading-tight sm:text-5xl">
          Yang bisa aku bawa ke pekerjaan barumu
        </h2>
      </Reveal>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {KEMAMPUAN.map((k, i) => (
          <Reveal key={k.judul} delay={i * 120} className="h-full">
            <div
              className="card-lift h-full border-[3px] bg-white p-5"
              style={{ borderColor: INK, boxShadow: `5px 5px 0 ${INK}` }}
            >
              <div className="mb-4 h-3 w-16 border-2" style={{ background: k.warna, borderColor: INK }} aria-hidden />
              <h3 className="font-display text-xl leading-snug">{k.judul}</h3>
              <p className="mt-2 leading-relaxed">{k.isi}</p>
              <p className="mt-3 text-sm font-semibold opacity-70">Dari: {k.dari}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
