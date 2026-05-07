import type { Ingredient, Recipe } from "./recipes-data";

const FRACTION_MAP: Array<[number, string]> = [
  [0, ""],
  [0.125, "⅛"],
  [0.25, "¼"],
  [1 / 3, "⅓"],
  [0.5, "½"],
  [2 / 3, "⅔"],
  [0.75, "¾"],
  [0.875, "⅞"],
  [1, ""],
];

function fmtQty(n: number): string {
  if (n === 0) return "0";
  const whole = Math.floor(n);
  const frac = n - whole;
  const eps = 0.04;
  for (const [v, g] of FRACTION_MAP) {
    if (Math.abs(frac - v) < eps) {
      if (v === 1) return String(whole + 1);
      if (g === "") return String(whole || 0);
      return (whole > 0 ? whole + " " : "") + g;
    }
  }
  const r = Math.round(n * 10) / 10;
  return String(r % 1 === 0 ? r : r.toFixed(1));
}

function scaleQty(qty: number, factor: number, scaleFlag: false | undefined) {
  if (scaleFlag === false) return qty;
  return qty * factor;
}

function fmtTimer(s: number) {
  const m = Math.floor(s / 60);
  const ss = s % 60;
  return `${String(m).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
}

function findIngredient(ings: Ingredient[], key: string): Ingredient | null {
  const k = key.toLowerCase().trim();
  return (
    ings.find((i) => {
      const blob = (i.name + " " + (i.note ?? "")).toLowerCase();
      return blob.includes(k);
    }) ?? null
  );
}

function StepBody({
  text,
  ings,
  factor,
}: {
  text: string;
  ings: Ingredient[];
  factor: number;
}) {
  const parts = text.split(/(\{[^}]+\})/g);
  return (
    <span>
      {parts.map((p, i) => {
        const m = p.match(/^\{(.+)\}$/);
        if (!m) return <span key={i}>{p}</span>;
        const ing = findIngredient(ings, m[1]);
        if (!ing) {
          return (
            <strong key={i} className="ing-ref">
              {m[1]}
            </strong>
          );
        }
        const q = scaleQty(ing.qty, factor, ing.scale);
        const qtyStr = ing.unit ? `${fmtQty(q)} ${ing.unit}` : fmtQty(q);
        const display =
          qtyStr.trim() === "0" || ing.qty === 0
            ? ing.name
            : `${qtyStr} ${ing.name.split(",")[0]}`;
        return (
          <strong key={i} className="ing-ref">
            {display}
          </strong>
        );
      })}
    </span>
  );
}

export type TimerView = {
  left: number;
  running: boolean;
};

type RecipeRowProps = {
  recipe: Recipe;
  isOpen: boolean;
  onToggle: () => void;
  servings: number;
  onServingsChange: (next: number) => void;
  getTimer: (stepIndex: number) => TimerView | undefined;
  onTimerTap: (stepIndex: number, seconds: number) => void;
};

export function RecipeRow({
  recipe,
  isOpen,
  onToggle,
  servings,
  onServingsChange,
  getTimer,
  onTimerTap,
}: RecipeRowProps) {
  const factor = servings / recipe.baseServings;
  const metaLine = `${recipe.category} · ${recipe.time} MIN · ${recipe.difficulty}`;

  return (
    <article className={`row ${isOpen ? "row-open" : ""}`}>
      <header
        className="row-head"
        onClick={onToggle}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onToggle();
          }
        }}
      >
        <span className="row-no">{recipe.no}</span>
        <span className="row-title" data-meta={metaLine}>
          {recipe.title}
        </span>
        <span className="row-cat">{recipe.category}</span>
        <span className="row-time">{recipe.time} MIN</span>
        <span className="row-diff">{recipe.difficulty}</span>
        <span className="row-toggle" aria-hidden>
          {isOpen ? "[ CLOSE ]" : "[ OPEN ]"}
        </span>
      </header>

      {isOpen && (
        <div className="row-body">
          <div className="r-grid">
            <aside className="r-meta">
              <div className="r-meta-block">
                <div className="r-meta-k">CUISINE</div>
                <div className="r-meta-v">{recipe.cuisine}</div>
              </div>
              <div className="r-meta-block">
                <div className="r-meta-k">TIME</div>
                <div className="r-meta-v">{recipe.time} MIN</div>
              </div>
              <div className="r-meta-block">
                <div className="r-meta-k">YIELD</div>
                <div className="r-meta-v">
                  {recipe.weight}
                  {recipe.weightUnit ? " " + recipe.weightUnit : ""}
                </div>
              </div>
              <div className="r-meta-block">
                <div className="r-meta-k">DIFFICULTY</div>
                <div className="r-meta-v">{recipe.difficulty}</div>
              </div>
              <div className="r-meta-block r-servings">
                <div className="r-meta-k">SERVINGS</div>
                <div className="r-stepper">
                  <button
                    onClick={() =>
                      onServingsChange(Math.max(1, servings - 1))
                    }
                    aria-label="decrease servings"
                  >
                    −
                  </button>
                  <span>{servings}</span>
                  <button
                    onClick={() =>
                      onServingsChange(Math.min(20, servings + 1))
                    }
                    aria-label="increase servings"
                  >
                    +
                  </button>
                </div>
              </div>
            </aside>

            <div className="r-main">
              <h2 className="r-title">
                {recipe.title.split(" ").map((w, i) => (
                  <span key={i} className="r-title-w">
                    {w}
                  </span>
                ))}
              </h2>
              <p className="r-blurb">{recipe.blurb}</p>
              <div className="r-rule" />

              <div className="r-cols">
                <section className="r-ings">
                  <h3 className="r-h3">[ INGREDIENTS ]</h3>
                  <ul>
                    {recipe.ingredients.map((ing, i) => {
                      const q = scaleQty(ing.qty, factor, ing.scale);
                      return (
                        <li key={i} className="ing-line">
                          <span className="ing-qty">{fmtQty(q)}</span>
                          <span className="ing-unit">{ing.unit || "—"}</span>
                          <span className="ing-name">
                            {ing.name}
                            {ing.note && (
                              <span className="ing-note"> — {ing.note}</span>
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </section>

                <section className="r-steps">
                  <h3 className="r-h3">[ METHOD ]</h3>
                  <ol>
                    {recipe.steps.map((s, i) => {
                      const t = s.timer ? getTimer(i) : undefined;
                      const left = t?.left ?? s.timer ?? 0;
                      const running = t?.running ?? false;
                      const done = t !== undefined && t.left === 0;
                      return (
                        <li key={i} className="step-line">
                          <span className="step-no">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <div className="step-body">
                            <StepBody
                              text={s.text}
                              ings={recipe.ingredients}
                              factor={factor}
                            />
                            {s.timer && (
                              <span
                                className={`timer ${running ? "timer-on" : ""} ${done ? "timer-done" : ""}`}
                                onClick={() => onTimerTap(i, s.timer!)}
                                title={
                                  done
                                    ? "Reset"
                                    : running
                                      ? "Pause"
                                      : "Start timer"
                                }
                              >
                                <span className="timer-glyph">
                                  {running ? "■" : done ? "↻" : "▶"}
                                </span>
                                <span className="timer-time">
                                  {fmtTimer(left)}
                                </span>
                              </span>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </section>
              </div>

              {recipe.notes && (
                <section className="r-notes">
                  <h3 className="r-h3">[ NOTES ]</h3>
                  <p>{recipe.notes}</p>
                </section>
              )}

              <div className="r-rule" />
              <div className="r-foot">
                <span>END · {recipe.no}</span>
                <span className="r-foot-sig">CLAUDE / RECIPES / 2026</span>
                <button className="r-close" onClick={onToggle}>
                  [ CLOSE ↑ ]
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
