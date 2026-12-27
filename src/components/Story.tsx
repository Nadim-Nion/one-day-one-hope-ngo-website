import { useRef, useEffect } from "react";
import film from "../assets/story.mp4";
export const Story = ({ close }: { close: () => void }) => {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog aria-label="Our story" ref={ref} onCancel={close}>
      <div className="p-4 flex justify-between">
        <b>One Day One Hope</b>
        <button onClick={close}>Close ×</button>
      </div>
      <video
        autoPlay
        controls
        muted
        playsInline
        className="w-full"
        src={film}
      />
      <div className="p-4 text-sm">
        A silent introduction using AI-generated illustrations.
      </div>
    </dialog>
  );
};
