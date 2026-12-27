import { photos } from "../data";
import { Expand } from "lucide-react";
export const Gallery = ({ pick }: { pick: (i: number) => void }) => (
  <section id="Gallery" className="tint">
    <div className="wrap space">
      <small>Gallery</small>
      <h2>Our work in pictures</h2>
      <p>AI-generated illustrations of our five programs.</p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {photos.map(([src, title], i) => (
          <button className="tile" key={src} onClick={() => pick(i)}>
            <img loading="lazy" src={src} alt={title} />
            <Expand />
          </button>
        ))}
      </div>
    </div>
  </section>
);
