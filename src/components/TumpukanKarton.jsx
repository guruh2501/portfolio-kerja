import { INK } from "../constants";

// Animasi tumpukan karton jatuh lalu terdorong keluar
export default function TumpukanKarton() {
  const warna = ["#FFD23F", "#FF5D47", "#4DA8FF", "#19C2A0", "#FFD23F"];
  return (
    <div className="relative mx-auto h-56 w-56 sm:h-72 sm:w-72" aria-hidden>
      <div className="absolute bottom-0 left-0 right-0 h-2 rounded-full" style={{ background: INK, opacity: 0.2 }} />
      {warna.map((w, i) => (
        <div
          key={i}
          className="stack-box absolute left-1/2 h-9 w-40 -translate-x-1/2 border-[3px] sm:h-11 sm:w-52"
          style={{
            bottom: `${8 + i * 40}px`,
            background: w,
            borderColor: INK,
            animationDelay: `${i * 0.45}s`,
          }}
        >
          <div className="absolute left-1/2 top-0 h-full w-3 -translate-x-1/2" style={{ background: "#FFF8EC", opacity: 0.6 }} />
        </div>
      ))}
    </div>
  );
}
