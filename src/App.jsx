import { useState } from "react";
import { PEKERJAAN } from "./data/pekerjaan";
import Hero from "./components/Hero";
import Pekerjaan from "./components/Pekerjaan";
import Kemampuan from "./components/Kemampuan";
import Kontak from "./components/Kontak";
import Lightbox from "./components/Lightbox";

export default function App() {
  const [box, setBox] = useState(null); // { job, i }

  return (
    <main className="font-body min-h-screen" style={{ background: "#FFF8EC", color: "#14123A" }}>
      <Hero />

      <div id="kerja">
        {PEKERJAAN.map((job) => (
          <Pekerjaan key={job.kode} job={job} onOpen={(j, i) => setBox({ job: j, i })} />
        ))}
      </div>

      <Kemampuan />
      <Kontak />
      <Lightbox box={box} setBox={setBox} />
    </main>
  );
}
