import { useEffect, useRef } from "react";
import { X, ArrowLeft, ArrowRight } from "lucide-react";
import { photos, programs, founder } from "../data";
export const Dialog = ({
  index,
  set,
}: {
  index: number;
  set: (n: number | null) => void;
}) => {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    return () => d.close();
  }, []);
  const p = programs[index],
    i = index - programs.length;
  const move = (step: number) =>
    !p && set(programs.length + ((i + step + photos.length) % photos.length));
  return (
    <dialog
      ref={ref}
      aria-label={p?.title ?? photos[i][1]}
      onCancel={() => set(null)}
      onClick={(e) => e.target === ref.current && set(null)}
      onKeyDown={(e) =>
        e.key === "ArrowLeft" ? move(-1) : e.key === "ArrowRight" && move(1)
      }
    >
      <div className="p-6">
        <div className="flex justify-between items-center mb-5">
          <small>{p ? "Our programs" : photos[i][1]}</small>
          <button aria-label="Close" onClick={() => set(null)}>
            <X />
          </button>
        </div>
        {p ? (
          <>
            <img
              src={p.image}
              alt=""
              className="w-full aspect-[2.5] object-cover rounded-xl"
            />
            <h2>{p.title}</h2>
            <p>{p.body}</p>
            <p>{p.action}</p>
            <a href={founder} target="_blank" rel="noreferrer" className="pill">
              The person behind <ArrowRight />
            </a>
          </>
        ) : (
          <>
            <img
              className="max-h-[62dvh] mx-auto rounded-xl"
              src={photos[i][0]}
              alt={photos[i][1]}
            />
            <div className="flex justify-between mt-5">
              <button aria-label="Previous photo" onClick={() => move(-1)}>
                <ArrowLeft />
              </button>
              {i + 1} / {photos.length}
              <button aria-label="Next photo" onClick={() => move(1)}>
                <ArrowRight />
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
};
