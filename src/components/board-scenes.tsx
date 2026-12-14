/** Flat campus scenes for poster cards — visual language matches the redesign mock. */
export type SceneKey =
  | "med"
  | "du"
  | "jnu"
  | "agri"
  | "kuet"
  | "sust"
  | "cu"
  | "cou"
  | "bup"
  | "mist"
  | "buet"
  | "engg"
  | "vars"
  | "default";

export function sceneKeyFor(universityId: string | null | undefined, kind?: string): SceneKey {
  if (kind === "coach-eng") return "engg";
  if (kind === "coach-varsity") return "vars";
  const id = (universityId || "").toLowerCase();
  if (id === "dghs" || id === "medical" || id === "dgme") return "med";
  if (id === "du") return "du";
  if (id === "jnu") return "jnu";
  if (id === "agri" || id === "acas") return "agri";
  if (id === "kuet") return "kuet";
  if (id === "sust") return "sust";
  if (id === "cu") return "cu";
  if (id === "cou") return "cou";
  if (id === "bup") return "bup";
  if (id === "mist") return "mist";
  if (id === "buet") return "buet";
  return "default";
}

const SKY: Record<SceneKey, string> = {
  med: "#0F3D3E",
  du: "#2A1F18",
  jnu: "#1B2A4A",
  agri: "#3D1A0F",
  kuet: "#1A1A1A",
  sust: "#4A1515",
  cu: "#1F2E22",
  cou: "#3B0F3B",
  bup: "#4A1020",
  mist: "#1A2433",
  buet: "#4A1212",
  engg: "#0B2F57",
  vars: "#3D1E63",
  default: "#1F1D1A",
};

export function SceneArt({ scene, className }: { scene: SceneKey; className?: string }) {
  const sky = SKY[scene] || SKY.default;
  return (
    <div className={className} style={{ background: sky }} aria-hidden>
      <svg viewBox="0 0 200 100" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        {scene === "med" && <MedScene />}
        {scene === "agri" && <AgriScene />}
        {scene === "du" && <DuScene />}
        {scene === "jnu" && <JnuScene />}
        {scene === "sust" && <AgriScene hot />}
        {scene === "buet" && <BuetScene />}
        {scene === "bup" && <BupScene />}
        {scene === "cou" && <CouScene />}
        {scene === "kuet" && <KuetScene />}
        {scene === "mist" && <MistScene />}
        {scene === "cu" && <CuScene />}
        {(scene === "engg" || scene === "vars" || scene === "default") && <DefaultScene />}
      </svg>
    </div>
  );
}

function Sun({ cx = 160, cy = 22, r = 14, fill = "#F6D86B" }: { cx?: number; cy?: number; r?: number; fill?: string }) {
  return <circle cx={cx} cy={cy} r={r} fill={fill} />;
}

function MedScene() {
  return (
    <g>
      <Sun cx={168} cy={20} fill="#5EEAD4" />
      <rect x="0" y="78" width="200" height="22" fill="#0A2E2F" />
      <rect x="55" y="28" width="90" height="55" rx="4" fill="#E8F7F5" />
      <rect x="70" y="40" width="18" height="18" fill="#0F3D3E" />
      <rect x="112" y="40" width="18" height="18" fill="#0F3D3E" />
      <rect x="88" y="58" width="24" height="25" fill="#B50D0D" />
      <rect x="95" y="20" width="10" height="14" fill="#E8F7F5" />
      <path d="M100 8v18M91 17h18" stroke="#FF5A4F" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

function AgriScene({ hot }: { hot?: boolean }) {
  const leaf = hot ? "#B8E065" : "#7CFF6B";
  return (
    <g>
      <Sun cx={30} cy={22} fill="#F6D86B" />
      <ellipse cx="100" cy="90" rx="90" ry="18" fill="#2A1208" />
      <path d="M100 85C100 85 70 40 100 20C130 40 100 85 100 85Z" fill={leaf} />
      <path d="M100 85C100 85 50 50 70 28C90 42 100 85 100 85Z" fill="#3D8B3D" opacity="0.9" />
      <path d="M100 85C100 85 150 50 130 28C110 42 100 85 100 85Z" fill="#5BC45B" opacity="0.9" />
      <rect x="96" y="70" width="8" height="20" fill="#5C3A1E" />
    </g>
  );
}

function DuScene() {
  return (
    <g>
      <Sun cx={170} cy={18} r={12} fill="#F0BBA2" />
      <rect x="0" y="80" width="200" height="20" fill="#1A1410" />
      <path d="M40 80V45h20v-12h20v12h20v35" fill="#C4A574" />
      <path d="M50 45h60" stroke="#8B6914" strokeWidth="3" />
      <circle cx="70" cy="55" r="4" fill="#2A1F18" />
      <circle cx="90" cy="55" r="4" fill="#2A1F18" />
      <circle cx="110" cy="55" r="4" fill="#2A1F18" />
      <path d="M130 80V50l30-15 30 15v30" fill="#A67C52" />
    </g>
  );
}

function JnuScene() {
  return (
    <g>
      <Sun cx={30} cy={20} fill="#A8C7FA" />
      <rect x="0" y="82" width="200" height="18" fill="#0F172A" />
      <rect x="50" y="40" width="100" height="42" fill="#93C5FD" />
      <path d="M50 40h100l-10-14H60z" fill="#60A5FA" />
      <rect x="70" y="52" width="14" height="18" fill="#1E3A5F" />
      <rect x="116" y="52" width="14" height="18" fill="#1E3A5F" />
      <rect x="90" y="55" width="20" height="27" fill="#1E3A5F" />
    </g>
  );
}

function BuetScene() {
  return (
    <g>
      <Sun cx={160} cy={22} fill="#FCA5A5" />
      <rect x="0" y="80" width="200" height="20" fill="#2A0A0A" />
      <text x="100" y="72" textAnchor="middle" fontSize="64" fontWeight="900" fill="#FEE2E2" fontFamily="sans-serif">
        A
      </text>
    </g>
  );
}

function BupScene() {
  return (
    <g>
      <Sun cx={30} cy={20} fill="#C4B5FD" />
      <rect x="0" y="82" width="200" height="18" fill="#2A0A14" />
      <path d="M100 20l40 16v28c0 22-16 34-40 40-24-6-40-18-40-40V36z" fill="#E9D5FF" />
      <path d="M100 38l12 12-12 12-12-12z" fill="#4C1D95" />
    </g>
  );
}

function CouScene() {
  return (
    <g>
      <Sun cx={168} cy={18} fill="#F0ABFC" />
      <rect x="0" y="80" width="200" height="20" fill="#2A0A2A" />
      <rect x="60" y="35" width="80" height="50" fill="#E879F9" />
      <path d="M60 35h80v-12l-40-14-40 14z" fill="#C026D3" />
      <rect x="90" y="55" width="20" height="30" fill="#4A044E" />
    </g>
  );
}

function KuetScene() {
  return (
    <g>
      <Sun cx={30} cy={22} fill="#FFC857" />
      <rect x="0" y="82" width="200" height="18" fill="#111" />
      <circle cx="100" cy="55" r="28" fill="none" stroke="#FFC857" strokeWidth="8" />
      <circle cx="100" cy="55" r="10" fill="#FFC857" />
      {[0, 45, 90, 135].map((a) => (
        <rect
          key={a}
          x="96"
          y="22"
          width="8"
          height="16"
          fill="#FFC857"
          transform={`rotate(${a} 100 55)`}
        />
      ))}
    </g>
  );
}

function MistScene() {
  return (
    <g>
      <Sun cx={160} cy={20} fill="#CBD5E1" />
      <rect x="0" y="80" width="200" height="20" fill="#0F172A" />
      <rect x="40" y="45" width="120" height="40" fill="#94A3B8" />
      <rect x="55" y="30" width="30" height="20" fill="#64748B" />
      <rect x="115" y="30" width="30" height="20" fill="#64748B" />
    </g>
  );
}

function CuScene() {
  return (
    <g>
      <Sun cx={30} cy={20} fill="#A7E3B5" />
      <rect x="0" y="80" width="200" height="20" fill="#0F1F14" />
      <path d="M30 80c20-40 40-50 70-50s50 10 70 50" fill="#4ADE80" opacity="0.5" />
      <rect x="70" y="48" width="60" height="35" fill="#86EFAC" />
    </g>
  );
}

function DefaultScene() {
  return (
    <g>
      <Sun />
      <rect x="0" y="80" width="200" height="20" fill="#111" />
      <rect x="60" y="40" width="80" height="45" fill="#A8A29E" />
    </g>
  );
}
