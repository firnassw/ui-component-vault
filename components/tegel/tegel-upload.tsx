// Tegel Upload: photos are made smaller in the browser before they are sent, so a slow connection only carries
// what is needed. It takes files by picking, dropping or pasting, and notices the same photo twice.
import { useEffect, useRef, useState, type ClipboardEvent, type DragEvent } from "react";

export type ReadyPhoto = { name: string; blob: Blob; width: number; height: number };
export type TegelUploadProps = {
  title?: string;
  /** Longest side after shrinking, in pixels. */
  longest?: number;
  max?: number;
  onReady?: (photos: ReadyPhoto[]) => void;
};
type Photo = { key: string; name: string; before: number; state: "waiting" | "working" | "ready" | "failed"; note?: string; url?: string; ready?: ReadyPhoto };

const TYPE = { fontFamily: "'Anek Latin', 'Trebuchet MS', Arial, sans-serif" };
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#10241D]";

const weight = (bytes: number) => (bytes < 1e6 ? `${Math.max(1, Math.round(bytes / 1e3))} KB` : `${(bytes / 1e6).toFixed(1)} MB`);

/** A fingerprint of the contents, so a renamed copy is still recognised. */
async function fingerprint(file: Blob) {
  if (!crypto.subtle) return `${file.size}`;
  const hash = await crypto.subtle.digest("SHA-256", await file.arrayBuffer());
  return Array.from(new Uint8Array(hash).slice(0, 12), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function shrink(file: File, longest: number): Promise<ReadyPhoto> {
  // Phones store photos sideways with a note on how to turn them. This applies the note.
  const picture = await createImageBitmap(file, { imageOrientation: "from-image" }).catch(() => {
    throw new Error(/hei[cf]$/i.test(file.name) ? "This browser cannot open HEIC. Save it as JPG first." : "This file is not a photo the browser can open.");
  });
  const scale = Math.min(1, longest / Math.max(picture.width, picture.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(picture.width * scale);
  canvas.height = Math.round(picture.height * scale);
  const pen = canvas.getContext("2d")!;
  pen.imageSmoothingQuality = "high";
  pen.drawImage(picture, 0, 0, canvas.width, canvas.height);
  picture.close();
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/webp", 0.8));
  const smaller = blob && blob.size < file.size ? blob : file;
  return { name: smaller === file ? file.name : file.name.replace(/\.\w+$/, "") + (blob!.type === "image/webp" ? ".webp" : ".png"), blob: smaller, width: canvas.width, height: canvas.height };
}

/** Draws a big photo of a tiled floor, so the component can be tried without looking for files. */
async function samplePhoto(name: string, floor: string, shape: string, tint: string): Promise<File> {
  const canvas = document.createElement("canvas");
  canvas.width = 2800;
  canvas.height = 2100;
  const pen = canvas.getContext("2d")!;
  const path = new Path2D(shape);
  const side = 350;
  for (let y = 0; y < 6; y++)
    for (let x = 0; x < 8; x++) {
      pen.setTransform(side / 40, 0, 0, side / 40, x * side, y * side);
      pen.fillStyle = floor;
      pen.fillRect(0.3, 0.3, 39.4, 39.4);
      pen.fillStyle = tint;
      pen.fill(path);
    }
  pen.resetTransform();
  // Grain, because a real photo has it and it is what makes the file heavy.
  const image = pen.getImageData(0, 0, canvas.width, canvas.height);
  let seed = name.length * 7919;
  for (let i = 0; i < image.data.length; i += 4) {
    seed = (seed * 48271) % 2147483647;
    const x = (i / 4) % canvas.width;
    const light = (seed % 34) - 17 - 60 * (x / canvas.width) + 10;
    for (let c = 0; c < 3; c++) image.data[i + c] += light;
  }
  pen.putImageData(image, 0, 0);
  const blob = await new Promise<Blob>((done) => canvas.toBlob((made) => done(made!), "image/jpeg", 0.92));
  return new File([blob], name, { type: "image/jpeg" });
}
const SAMPLES = [
  ["veranda.jpg", "#14523F", "M20 20Q11 10 20 1Q29 10 20 20Q30 11 39 20Q30 29 20 20Q29 30 20 39Q11 30 20 20Q10 29 1 20Q10 11 20 20Z", "#F4A3B5"],
  ["kitchen.jpg", "#D5E6B8", "M20 2L25.3 7.2H32.8V14.7L38 20L32.8 25.3V32.8H25.3L20 38L14.7 32.8H7.2V25.3L2 20L7.2 14.7V7.2H14.7Z", "#14523F"],
  ["stairs.jpg", "#FFFFFF", "M13 0H27A27 27 0 0 1 0 27V13A13 13 0 0 0 13 0ZM40 13V27A13 13 0 0 0 27 40H13A27 27 0 0 1 40 13Z", "#B3202C"],
] as const;

export default function TegelUpload({ title = "Show us the room", longest = 1600, max = 6, onReady }: TegelUploadProps) {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [over, setOver] = useState(false);
  const [note, setNote] = useState("");
  const [drawing, setDrawing] = useState(false);
  const picker = useRef<HTMLInputElement>(null);
  const list = useRef<Photo[]>([]);
  const queue = useRef(Promise.resolve());
  const depth = useRef(0);

  const show = (next: Photo[]) => {
    list.current = next;
    setPhotos(next);
  };
  const patch = (key: string, change: Partial<Photo>) => show(list.current.map((photo) => (photo.key === key ? { ...photo, ...change } : photo)));
  const tell = () => onReady?.(list.current.flatMap((photo) => photo.ready ?? []));

  useEffect(
    () => () => {
      for (const photo of list.current) if (photo.url) URL.revokeObjectURL(photo.url);
    },
    [],
  );

  const add = async (files: File[]) => {
    const notes: string[] = [];
    for (const file of files) {
      if (list.current.length >= max) {
        notes.push(`${max} photos is the most. The rest were left out.`);
        break;
      }
      const key = await fingerprint(file);
      const twin = list.current.find((photo) => photo.key === key);
      if (twin) {
        notes.push(`${file.name} is already here${twin.name === file.name ? "" : ` as ${twin.name}`}.`);
        continue;
      }
      show([...list.current, { key, name: file.name, before: file.size, state: "waiting" }]);
      // One at a time, so a handful of large photos does not fill a phone's memory.
      queue.current = queue.current.then(async () => {
        if (!list.current.some((photo) => photo.key === key)) return;
        patch(key, { state: "working" });
        try {
          const ready = await shrink(file, longest);
          patch(key, { state: "ready", ready, url: URL.createObjectURL(ready.blob) });
          tell();
        } catch (error) {
          patch(key, { state: "failed", note: (error as Error).message });
        }
      });
    }
    setNote(notes.join(" "));
  };
  const remove = (photo: Photo) => {
    if (photo.url) URL.revokeObjectURL(photo.url);
    show(list.current.filter((other) => other.key !== photo.key));
    setNote(`${photo.name} removed`);
    tell();
  };
  const cover = (photo: Photo) => {
    show([photo, ...list.current.filter((other) => other.key !== photo.key)]);
    setNote(`${photo.name} is the cover now`);
    tell();
  };
  const drag = (event: DragEvent, change: number) => {
    if (!event.dataTransfer.types.includes("Files")) return;
    event.preventDefault();
    depth.current += change;
    setOver(depth.current > 0);
  };

  const ready = photos.filter((photo) => photo.ready);
  const before = ready.reduce((sum, photo) => sum + photo.before, 0);
  const after = ready.reduce((sum, photo) => sum + photo.ready!.blob.size, 0);
  const slots = Math.max(photos.length, Math.min(max, 6));

  return (
    <section
      style={TYPE}
      onDragEnter={(event) => drag(event, 1)}
      onDragLeave={(event) => drag(event, -1)}
      onDragOver={(event) => drag(event, 0)}
      onDrop={(event) => {
        event.preventDefault();
        depth.current = 0;
        setOver(false);
        void add([...event.dataTransfer.files]);
      }}
      onPaste={(event: ClipboardEvent) => event.clipboardData.files.length && void add([...event.clipboardData.files])}
      className={`@container w-full text-[#10241D] transition-colors ${over ? "bg-[#D5E6B8]" : "bg-[#F4A3B5]"}`}
    >
      <div className="p-5 @2xl:p-9">
        <h2 className="text-[clamp(30px,6.4cqw,46px)] leading-[1.04] font-bold tracking-[-0.015em]">
          {over ? "Let go, we have them" : ready.length ? `${weight(before)} is now ${weight(after)}` : title}
        </h2>
        <p className="mt-2 max-w-[56ch] text-[18px] leading-6">
          {ready.length
            ? `${ready.length} ${ready.length === 1 ? "photo is" : "photos are"} ready to send. The first one is the cover.`
            : `Drop, paste or pick up to ${max} photos. They are made smaller here, before anything is sent.`}
        </p>

        <ul className="mt-5 grid grid-cols-2 gap-0.5 @lg:grid-cols-3">
          {photos.map((photo, i) => (
            <li key={photo.key} className="group relative aspect-[4/3] overflow-hidden bg-white">
              {photo.url ? (
                <img src={photo.url} alt={photo.name} width={photo.ready!.width} height={photo.ready!.height} className="absolute inset-0 size-full object-cover" />
              ) : (
                <p role={photo.state === "failed" ? "alert" : undefined} className={`p-3 text-[17px] leading-5 ${photo.state === "failed" ? "font-semibold text-[#B3202C]" : ""}`}>
                  {photo.state === "failed" ? photo.note : photo.state === "working" ? "Making it smaller" : "In line"}
                </p>
              )}
              <p className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-white px-3 py-2 text-[16px] leading-5">
                <span className="min-w-0">
                  <b className="block truncate font-semibold">{photo.name}</b>
                  <span className="tabular-nums">{photo.ready ? `${weight(photo.before)} to ${weight(photo.ready.blob.size)}` : weight(photo.before)}</span>
                </span>
              </p>
              <div className="absolute inset-x-0 top-0 flex justify-between">
                {i === 0 ? (
                  <span className="grid h-11 place-items-center bg-[#14523F] px-3 text-[16px] font-semibold text-white">Cover</span>
                ) : photo.ready ? (
                  <button type="button" onClick={() => cover(photo)} className={`h-11 bg-white px-3 text-[16px] font-semibold hover:bg-[#D5E6B8] ${FOCUS} focus-visible:outline-offset-[-3px]`}>
                    Make cover
                  </button>
                ) : (
                  <span />
                )}
                <button type="button" aria-label={`Remove ${photo.name}`} onClick={() => remove(photo)} className={`grid size-11 place-items-center bg-white hover:bg-[#10241D] hover:text-white ${FOCUS} focus-visible:outline-offset-[-3px]`}>
                  <svg viewBox="0 0 12 12" className="size-3.5" aria-hidden="true">
                    <path d="M1 1L11 11M11 1L1 11" stroke="currentColor" strokeWidth="2.2" />
                  </svg>
                </button>
              </div>
            </li>
          ))}
          {Array.from({ length: slots - photos.length }, (_, i) => (
            <li key={i} className={i > 1 && !photos.length ? "hidden @lg:block" : ""}>
              <button
                type="button"
                tabIndex={i ? -1 : 0}
                aria-label="Pick photos"
                aria-hidden={i ? true : undefined}
                onClick={() => picker.current?.click()}
                className={`grid aspect-[4/3] w-full place-items-center transition-colors hover:bg-white ${over ? "bg-white" : "bg-[#F9CDD7]"} ${FOCUS} focus-visible:outline-offset-[-3px]`}
              >
                <svg viewBox="0 0 40 40" className="size-14" aria-hidden="true">
                  <path d="M20 8V32M8 20H32" stroke="#14523F" strokeWidth="4" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
        <input
          ref={picker}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(event) => {
            void add([...(event.target.files ?? [])]);
            event.target.value = "";
          }}
        />

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
          <button type="button" onClick={() => picker.current?.click()} disabled={photos.length >= max} className={`h-14 bg-[#14523F] px-6 text-[20px] font-semibold text-white hover:bg-[#10241D] disabled:opacity-50 ${FOCUS}`}>
            Pick photos
          </button>
          <button
            type="button"
            disabled={drawing}
            onClick={async () => {
              setDrawing(true);
              for (const [name, floor, shape, tint] of SAMPLES) await add([await samplePhoto(name, floor, shape, tint)]);
              setDrawing(false);
            }}
            className={`h-14 px-1 text-[18px] font-semibold underline decoration-2 underline-offset-4 hover:text-[#14523F] disabled:cursor-progress ${FOCUS}`}
          >
            {drawing ? "Drawing sample photos" : "Try it with sample photos"}
          </button>
          <p role="status" className="text-[17px] leading-5">
            {note}
          </p>
        </div>
      </div>
    </section>
  );
}
