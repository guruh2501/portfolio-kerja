import { INK } from "../constants";
import Reveal from "./Reveal";
import Galeri from "./Galeri";

// Satu blok pekerjaan: kartu di kiri, foto di kanan
export default function Pekerjaan({ job, onOpen }) {
  return (
    <section className="relative overflow-hidden py-14 sm:py-20" style={{ background: job.warna, color: INK }}>
      <span
        aria-hidden
        className="float-slow pointer-events-none absolute -right-2 -top-6 select-none font-display text-[9rem] leading-none opacity-20 sm:text-[16rem]"
      >
        {job.kode}
      </span>

      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="inline-block -rotate-2 border-[3px] bg-white px-3 py-1 text-sm font-bold transition hover:rotate-2" style={{ borderColor: INK }}>
            {job.status}
          </p>
          <h2 className="mt-4 font-display text-4xl leading-[1.05] sm:text-6xl">{job.peran}</h2>
          <p className="mt-2 text-lg font-semibold">
            {job.tempat} <span className="font-normal opacity-75">({job.periode})</span>
          </p>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:items-center">
          <Reveal delay={100}>
            <div
              className="card-lift border-[3px] bg-white p-5 sm:p-6"
              style={{ borderColor: INK, boxShadow: `7px 7px 0 ${INK}` }}
            >
              <p className="leading-relaxed">{job.ringkas}</p>
              <ul className="mt-4 space-y-2">
                {job.tugas.map((t) => (
                  <li key={t} className="flex gap-3 leading-relaxed">
                    <span aria-hidden className="mt-2 h-2.5 w-2.5 shrink-0 rotate-45" style={{ background: job.warna, border: `2px solid ${INK}` }} />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {job.skill.map((s) => (
                  <span key={s} className="chip border-2 px-3 py-1 text-sm font-semibold" style={{ borderColor: INK }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={250}>
            <h3 className="mb-3 font-display text-xl">Dokumentasi</h3>
            <Galeri job={job} onOpen={onOpen} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
