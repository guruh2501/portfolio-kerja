import { INK } from "../constants";

// Satu foto per pekerjaan. Kalau belum ada, tampil placeholder.
export default function Galeri({ job, onOpen }) {
  const f = job.foto[0];

  if (!f) {
    return (
      <div
        className="flex aspect-[4/3] flex-col items-center justify-center gap-2 border-[3px] border-dashed text-center"
        style={{ borderColor: INK, background: `${job.warna}33` }}
      >
        <svg
          width="34"
          height="34"
          viewBox="0 0 24 24"
          fill="none"
          stroke={INK}
          strokeWidth="2"
          aria-hidden
        >
          <rect x="3" y="6" width="18" height="14" rx="2" />
          <circle cx="12" cy="13" r="3.5" />
          <path d="M8 6l1.5-2h5L16 6" />
        </svg>
        <span className="px-2 font-semibold">Foto dokumentasi</span>
      </div>
    );
  }

  return (
    <button
      onClick={() => onOpen(job, 0)}
      className="group relative block aspect-[4/3] w-full overflow-hidden border-[3px] bg-white"
      style={{ borderColor: INK, boxShadow: `7px 7px 0 ${INK}` }}
      aria-label={`Perbesar foto: ${f.caption}`}
    >
      <img
        src={f.src}
        alt={f.caption}
        loading="lazy"
        style={{ objectPosition: f.posisi || "center" }}
        className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
      />
      <span
        className="absolute inset-x-0 bottom-0 translate-y-full px-3 py-2 text-left text-sm font-semibold transition group-hover:translate-y-0"
        style={{ background: job.warna, color: INK }}
      >
        {f.caption}
      </span>
    </button>
  );
}
