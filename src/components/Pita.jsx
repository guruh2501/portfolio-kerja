import { INK } from "../constants";
import { MARQUEE } from "../data/profil";

// Pita teks berjalan
export default function Pita() {
  const warna = ["#FFD23F", "#FF5D47", "#19C2A0", "#4DA8FF"];
  return (
    <div className="overflow-hidden border-y-[3px] py-3" style={{ borderColor: INK, background: INK, color: "#FFF8EC" }} aria-hidden>
      <div className="marquee font-display text-xl">
        {[...MARQUEE, ...MARQUEE].map((m, i) => (
          <span key={i} className="mx-6 flex items-center gap-6 whitespace-nowrap">
            {m}
            <span className="inline-block h-3 w-3 rotate-45" style={{ background: warna[i % 4] }} />
          </span>
        ))}
      </div>
    </div>
  );
}
