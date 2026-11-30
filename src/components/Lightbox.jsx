import { useEffect } from "react";

// Tampilan foto besar. box = { job, i } atau null
export default function Lightbox({ box, setBox }) {
  useEffect(() => {
    if (!box) return;
    const onKey = (e) => {
      const n = box.job.foto.length;
      if (e.key === "Escape") setBox(null);
      if (e.key === "ArrowRight") setBox({ ...box, i: (box.i + 1) % n });
      if (e.key === "ArrowLeft") setBox({ ...box, i: (box.i - 1 + n) % n });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [box, setBox]);

  const foto = box && box.job.foto[box.i];
  if (!foto) return null;
  const n = box.job.foto.length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={() => setBox(null)}
    >
      <figure className="pop max-h-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
        <img src={foto.src} alt={foto.caption} className="max-h-[75vh] w-full border-[3px] border-white object-contain" />
        <figcaption className="mt-3 flex items-center justify-between gap-3 text-white">
          <span>{foto.caption}</span>
          <span className="flex gap-2">
            {n > 1 && (
              <>
                <button className="border-2 border-white px-3 py-1" onClick={() => setBox({ ...box, i: (box.i - 1 + n) % n })} aria-label="Foto sebelumnya">‹</button>
                <button className="border-2 border-white px-3 py-1" onClick={() => setBox({ ...box, i: (box.i + 1) % n })} aria-label="Foto berikutnya">›</button>
              </>
            )}
            <button className="border-2 border-white px-3 py-1" onClick={() => setBox(null)}>Tutup</button>
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
