import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import type { CalendarEvent } from "@/lib/calendar";
import { monthMatrix } from "@/lib/calendar";
import { cn } from "@/lib/cn";
import { formatDay, relativeDay, todayISO } from "@/lib/dates";

type BoardFilter = "all" | "exam" | "end" | "mock" | "mine";

function boardKind(kind: CalendarEvent["kind"]): "exam" | "end" | "start" | "admit" | "mock" | "other" {
  if (kind === "exam") return "exam";
  if (kind === "closes") return "end";
  if (kind === "opens") return "start";
  if (kind === "admit") return "admit";
  if (kind === "coach-eng" || kind === "coach-varsity") return "mock";
  return "other";
}

function labelFor(e: CalendarEvent, past: boolean): string {
  if (e.personal) return past ? "YOURS" : "PERSONAL";
  const k = boardKind(e.kind);
  if (k === "mock") return "MOCK";
  if (k === "exam") return past ? "EXAM" : "EXAM DAY";
  if (k === "end") return past ? "ENDED" : "APPLY ENDS";
  if (k === "start") return past ? "OPENED" : "APPLY OPENS";
  if (k === "admit") return "ADMIT CARD";
  return "NOTE";
}

function styleFor(
  e: CalendarEvent,
  past: boolean,
  night: boolean,
): { bg: string; fg: string; border: string; small: boolean; accent: string } {
  const k = boardKind(e.kind);
  if (e.personal && !past)
    return { bg: "#FFF0A8", fg: "#141210", border: "#141210", small: false, accent: "#FF5A4F" };
  if (past)
    return { bg: "var(--bc-pastbg)", fg: "var(--bc-pastfg)", border: "transparent", small: true, accent: "#8A8478" };
  if (k === "mock" && e.kind === "coach-eng")
    return { bg: "#CFE0F2", fg: "#0B2F57", border: "#14477F", small: true, accent: "#14477F" };
  if (k === "mock")
    return { bg: "#E5D8F2", fg: "#3D1E63", border: "#6A3FA0", small: true, accent: "#6A3FA0" };
  if (k === "exam")
    return {
      bg: "#141210",
      fg: "#FBF7EC",
      border: night ? "#F3EDDF" : "#141210",
      small: false,
      accent: "#FF5A4F",
    };
  if (k === "end") return { bg: "#B50D0D", fg: "#FFFFFF", border: "#B50D0D", small: false, accent: "#FFB4A2" };
  if (k === "admit") return { bg: "#F6D2A8", fg: "#3A1A00", border: "#B4530A", small: false, accent: "#B4530A" };
  return { bg: "#FBF7EC", fg: "#141210", border: "#141210", small: false, accent: "#141210" };
}

function heroStyle(e: CalendarEvent): { bg: string; fg: string; border: string } {
  if (e.personal) return { bg: "#FFF0A8", fg: "#141210", border: "#141210" };
  const k = boardKind(e.kind);
  if (k === "exam") return { bg: "#141210", fg: "#FBF7EC", border: "#141210" };
  if (k === "end") return { bg: "#B50D0D", fg: "#FFFFFF", border: "#B50D0D" };
  if (k === "admit") return { bg: "#F6D2A8", fg: "#3A1A00", border: "#B4530A" };
  return { bg: "#FBF7EC", fg: "#141210", border: "#141210" };
}

export function BoardCalendar({
  events,
  cursor,
  today = todayISO(),
  selected,
  onPickDay,
}: {
  events: CalendarEvent[];
  cursor: string;
  today?: string;
  selected: string;
  onPickDay: (day: string, firstId?: string | null) => void;
}) {
  const [filter, setFilter] = useState<BoardFilter>("all");
  const [query, setQuery] = useState("");
  const [night, setNight] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);

  const year = Number(cursor.slice(0, 4));
  const month = Number(cursor.slice(5, 7)) - 1;
  const monthKey = cursor.slice(0, 7);
  const monthDays = monthMatrix(year, month);
  const monthLabel = formatDay(`${monthKey}-01`).slice(3);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((e) => {
      const bk = boardKind(e.kind);
      if (filter === "exam" && bk !== "exam") return false;
      if (filter === "end" && bk !== "end") return false;
      if (filter === "mock" && bk !== "mock") return false;
      if (filter === "mine" && !e.personal) return false;
      if (!q) return true;
      const hay = `${e.shortName ?? ""} ${e.title} ${e.action} ${e.universityId ?? ""} ${e.notes}`.toLowerCase();
      return hay.includes(q);
    });
  }, [events, filter, query]);

  const hero = useMemo(() => {
    const upcoming = events
      .filter((e) => e.day >= today && boardKind(e.kind) !== "mock")
      .sort((a, b) => {
        if (a.day !== b.day) return a.day.localeCompare(b.day);
        if (a.personal !== b.personal) return a.personal ? -1 : 1;
        const rank = (e: CalendarEvent) => {
          const k = boardKind(e.kind);
          if (k === "exam") return 0;
          if (k === "end") return 1;
          if (k === "admit") return 2;
          return 3;
        };
        return rank(a) - rank(b);
      });
    const picks: CalendarEvent[] = [];
    const take = (pred: (e: CalendarEvent) => boolean) => {
      const hit = upcoming.find((e) => pred(e) && !picks.includes(e));
      if (hit) picks.push(hit);
    };
    take((e) => e.personal);
    take((e) => boardKind(e.kind) === "exam");
    take((e) => boardKind(e.kind) === "end");
    take((e) => boardKind(e.kind) === "admit");
    while (picks.length < 4) {
      const next = upcoming.find((e) => !picks.includes(e));
      if (!next) break;
      picks.push(next);
    }
    return picks.slice(0, 4);
  }, [events, today]);

  const filters: { id: BoardFilter; label: string }[] = [
    { id: "all", label: "ALL" },
    { id: "exam", label: "EXAMS" },
    { id: "end", label: "DEADLINES" },
    { id: "mock", label: "MOCKS" },
    { id: "mine", label: "MINE" },
  ];

  return (
    <div className={cn("bc", night && "bc--night")}>
      <div className="bc-toolbar">
        <div className="bc-mark" aria-hidden>
          A<span>//</span>26
        </div>
        <input
          type="search"
          className="bc-search"
          aria-label="Search calendar"
          placeholder="Search: DU, BUET, Agri, personal…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="button" className="bc-btn" onClick={() => setNight((v) => !v)}>
          {night ? "DAY" : "NIGHT"}
        </button>
      </div>

      {hero.length > 0 ? (
        <div className="bc-hero">
          {hero.map((e, i) => {
            const st = heroStyle(e);
            const rel = relativeDay(e.day);
            const kicker = `${labelFor(e, false)} · ${formatDay(e.day).toUpperCase()}`;
            return (
              <button
                key={e.id}
                type="button"
                className={cn("bc-hero-card lift", i === 0 && "bc-hero-card--wide")}
                style={{ background: st.bg, color: st.fg, borderColor: st.border }}
                onClick={() => onPickDay(e.day, e.id)}
              >
                <div className="bc-hero-art" aria-hidden>
                  <span className="bc-hero-dot" />
                  {e.personal ? <span className="bc-hero-badge">YOURS</span> : null}
                </div>
                <div className="bc-hero-body">
                  <p className="bc-hero-kicker">{kicker}</p>
                  <p className="bc-hero-when">{rel}</p>
                  <p className="bc-hero-what">
                    {e.shortName ? `${e.shortName} · ` : ""}
                    {e.action}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="bc-filters">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            className={cn("bc-filter", filter === f.id && "bc-filter--on")}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
        <p className="bc-month-label">{monthLabel}</p>
      </div>

      <div className="bc-grid-wrap">
        <div className="bc-wd">
          {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((d) => (
            <p key={d}>{d}</p>
          ))}
        </div>
        <div className="bc-grid">
          {monthDays.map((day, di) => {
            const inMonth = day.startsWith(monthKey);
            const items = filtered
              .filter((e) => e.day === day)
              .sort((a, b) => {
                if (a.personal !== b.personal) return a.personal ? -1 : 1;
                return 0;
              });
            const isToday = day === today;
            const isSelected = selected === day;
            const past = day < today;
            const due = !past && items.some((e) => boardKind(e.kind) === "end");
            const row = Math.floor(di / 7);
            const col = di % 7;
            const totalRows = Math.ceil(monthDays.length / 7);
            const popUp = row >= totalRows - 2;
            const popRight = col >= 5;

            return (
              <div
                key={day}
                className={cn(
                  "bc-day",
                  !inMonth && "bc-day--out",
                  past && inMonth && "bc-day--past",
                  due && "bc-day--due",
                  isToday && "bc-day--today",
                  isSelected && "bc-day--sel",
                )}
              >
                <button
                  type="button"
                  className="bc-day-head"
                  onClick={() => onPickDay(day, items[0]?.id ?? null)}
                >
                  <span className="bc-day-num">
                    {Number(day.slice(8))}
                    {isToday ? <i>TODAY</i> : null}
                  </span>
                  {items.some((e) => e.personal) ? <span className="bc-day-mine">★</span> : null}
                </button>
                <div className="bc-day-stack">
                  {items.slice(0, 5).map((e) => {
                    const st = styleFor(e, past, night);
                    const poster = !st.small;
                    const open = openId === e.id;
                    return (
                      <div
                        key={e.id}
                        className={cn(
                          "bc-chip-wrap",
                          open && "bc-chip-wrap--open",
                          popUp && "bc-chip-wrap--up",
                          popRight && "bc-chip-wrap--right",
                        )}
                        onMouseEnter={() => setOpenId(e.id)}
                        onMouseLeave={() => setOpenId((id) => (id === e.id ? null : id))}
                      >
                        <button
                          type="button"
                          className={cn(
                            "bc-chip lift",
                            poster ? "bc-chip--poster" : "bc-chip--small",
                            past && "bc-chip--past",
                            e.personal && "bc-chip--mine",
                          )}
                          style={{
                            background: st.bg,
                            color: st.fg,
                            borderColor: st.border,
                          }}
                          onClick={() => onPickDay(day, e.id)}
                          onFocus={() => setOpenId(e.id)}
                          onBlur={() => setOpenId((id) => (id === e.id ? null : id))}
                        >
                          {poster ? (
                            <>
                              <span className="bc-chip-bar" style={{ background: st.accent }} />
                              <span className="bc-chip-body">
                                <span className="bc-chip-row">
                                  <span className="bc-chip-name">{e.shortName ?? (e.personal ? "YOU" : "DESK")}</span>
                                  {e.action ? <span className="bc-chip-unit">{e.action}</span> : null}
                                </span>
                                <span className="bc-chip-label">{labelFor(e, past)}</span>
                              </span>
                            </>
                          ) : (
                            <span className="bc-chip-small-inner">
                              <span className="bc-chip-name">{e.shortName ?? (e.personal ? "YOU" : "DESK")}</span>
                              <span className="bc-chip-label">{labelFor(e, past)}</span>
                            </span>
                          )}
                        </button>
                        {open ? (
                          <div className="bc-pop" role="tooltip" style={{ borderColor: st.accent }}>
                            <strong>
                              {e.shortName ?? (e.personal ? "Personal" : "Desk")}
                              {e.action ? ` · ${e.action}` : ""}
                            </strong>
                            <span>
                              {labelFor(e, past)} · {formatDay(e.day)}
                              {e.time ? ` · ${e.time}` : ""}
                            </span>
                            <span className="bc-pop-meta">{e.confidenceLabel}</span>
                            {e.reqLines.slice(0, 3).map((line) => (
                              <span key={line} className="bc-pop-line">
                                {line}
                              </span>
                            ))}
                            {e.notes && !e.reqLines.includes(e.notes) ? (
                              <span className="bc-pop-line">{e.notes.slice(0, 140)}</span>
                            ) : null}
                            {e.circularId ? (
                              <Link
                                to="/circulars/$id"
                                params={{ id: e.circularId }}
                                className="bc-pop-link"
                                onClick={(ev) => ev.stopPropagation()}
                              >
                                OPEN CIRCULAR →
                              </Link>
                            ) : null}
                            <button type="button" className="bc-pop-link" onClick={() => onPickDay(day, e.id)}>
                              OPEN DAY PANEL →
                            </button>
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                  {items.length > 5 ? (
                    <button type="button" className="bc-more" onClick={() => onPickDay(day, items[5]?.id ?? null)}>
                      +{items.length - 5} more
                    </button>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bc-legend" aria-label="Legend">
        <span>
          <i style={{ background: "#141210" }} /> EXAM DAY
        </span>
        <span>
          <i style={{ background: "#B50D0D" }} /> APPLICATION ENDS
        </span>
        <span>
          <i style={{ background: "#CFE0F2", borderColor: "#14477F" }} /> ENGINEERING MOCK
        </span>
        <span>
          <i style={{ background: "#E5D8F2", borderColor: "#6A3FA0" }} /> VARSITY MOCK
        </span>
        <span>
          <i style={{ background: "#F6D2A8", borderColor: "#B4530A" }} /> ADMIT CARD
        </span>
        <span>
          <i style={{ background: "#FBF7EC", borderColor: "#141210" }} /> APPLICATION OPENS
        </span>
        <span>
          <i style={{ background: "#FFF0A8", borderColor: "#141210" }} /> PERSONAL
        </span>
      </div>
    </div>
  );
}
