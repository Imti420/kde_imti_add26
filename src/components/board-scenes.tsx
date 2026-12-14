import { SCENES, type Scene } from "@/lib/scenes";

export type SceneKey = keyof typeof SCENES | string;

const UNI_TO_SCENE: Record<string, string> = {
  dghs: "med",
  medical: "med",
  dgme: "med",
  du: "du",
  jnu: "jnu",
  agri: "agri",
  acas: "agri",
  kuet: "kuet",
  ju: "ju",
  afmc: "afmc",
  bup: "bup",
  sust: "sust",
  cuet: "cuet",
  ruet: "ruet",
  maritime: "maritime",
  maru: "maritime",
  cu: "cu",
  butex: "butex",
  aaub: "aaub",
  buet: "buet",
  hstu: "hstu",
  ku: "ku",
  mist: "mist",
  ru: "ru",
  gst: "gst",
  cou: "cou",
};

export function sceneKeyFor(universityId: string | null | undefined, kind?: string): string {
  if (kind === "coach-eng") return "kuet"; // gear-ish fallback
  if (kind === "coach-varsity") return "du";
  const id = (universityId || "").toLowerCase();
  return UNI_TO_SCENE[id] || "du";
}

export function getScene(key: string): Scene {
  return (SCENES[key] || SCENES.du || Object.values(SCENES)[0]) as Scene;
}

/** Renders official 6-layer campus scene SVG (200×120). */
export function SceneArt({
  scene,
  className,
  title,
}: {
  scene: string;
  className?: string;
  title?: string;
}) {
  const s = getScene(scene);
  return (
    <div className={className} style={{ background: s.sky }} aria-hidden={title ? undefined : true}>
      <svg
        viewBox="0 0 200 120"
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid slice"
        role={title ? "img" : "presentation"}
        aria-label={title}
        style={{ display: "block" }}
      >
        {s.sun ? <path d={s.sun} fill={s.sunC} /> : null}
        {s.far ? <path d={s.far} fill={s.farC} /> : null}
        {s.main ? <path d={s.main} fill={s.mainC} /> : null}
        {s.line ? (
          <path
            d={s.line}
            fill="none"
            stroke={s.lineC}
            strokeWidth={s.lineW || 3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : null}
        {s.det ? <path d={s.det} fill={s.detC} fillRule="evenodd" /> : null}
        {s.gnd ? <path d={s.gnd} fill={s.gndC} /> : null}
      </svg>
    </div>
  );
}
