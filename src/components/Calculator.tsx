import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { evaluateExpression, formatCalc, keyToToken } from "../lib/calculator";
import { loadMemory, saveMemory } from "../lib/memory";

const KEY = "calculator";
const WIDE = "(min-width: 600px) and (min-height: 500px)";

type CalcMemory = { open: boolean; x: number; y: number; expr: string };

const KEYS = ["C", "⌫", "(", ")", "7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "0", ".", "%", "+"] as const;

function fallbackPosition(): { x: number; y: number } {
  return {
    x: Math.max(12, window.innerWidth - 320),
    y: Math.max(12, window.innerHeight - 470),
  };
}

function readCalc(): CalcMemory {
  const saved = loadMemory<Partial<CalcMemory>>(KEY);
  const place = fallbackPosition();
  return {
    open: Boolean(saved?.open),
    x: typeof saved?.x === "number" ? saved.x : place.x,
    y: typeof saved?.y === "number" ? saved.y : place.y,
    expr: typeof saved?.expr === "string" ? saved.expr : "",
  };
}

function clamp(x: number, y: number, width: number, height: number): { x: number; y: number } {
  const maxX = Math.max(8, window.innerWidth - width - 8);
  const maxY = Math.max(8, window.innerHeight - height - 8);
  return { x: Math.min(Math.max(8, x), maxX), y: Math.min(Math.max(8, y), maxY) };
}

function append(current: string, token: string): string {
  if (token === "C") return "";
  if (token === "⌫") return current.slice(0, -1);
  if (token === "−") token = "-";
  if (token === "-" || token === "+" || token === "×" || token === "÷") {
    if (!current) return token === "-" ? "-" : current;
    const last = current.slice(-1);
    if ("+-×÷".includes(last)) return current.slice(0, -1) + token;
    return current + token;
  }
  if (token === ".") {
    const chunk = current.split(/[+\-×÷()]/).pop() ?? "";
    if (chunk.includes(".")) return current;
    return chunk ? current + "." : `${current}0.`;
  }
  if (token === "%") {
    if (!current || /[+\-×÷(.]$/.test(current) || current.endsWith("%")) return current;
    return current + "%";
  }
  if (token === "(") return `${current}(`;
  if (token === ")") {
    const open = (current.match(/\(/g) ?? []).length;
    const close = (current.match(/\)/g) ?? []).length;
    if (!current || close >= open) return current;
    return `${current})`;
  }
  return current + token;
}

export function Calculator() {
  const [wide, setWide] = useState(() => window.matchMedia(WIDE).matches);
  const [state, setState] = useState<CalcMemory>(readCalc);
  const panelRef = useRef<HTMLElement>(null);
  const dragging = useRef(false);
  const fresh = useRef(false);
  const pushRef = useRef<(token: string) => void>(() => undefined);

  useEffect(() => {
    const media = window.matchMedia(WIDE);
    const onChange = () => setWide(media.matches);
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!wide || dragging.current) return;
    saveMemory(KEY, state);
  }, [wide, state]);

  function push(token: string) {
    setState((current) => {
      if (token === "=") {
        const solved = evaluateExpression(current.expr);
        if (solved && "value" in solved) {
          fresh.current = true;
          return { ...current, expr: formatCalc(solved.value) };
        }
        return current;
      }
      if (token === "C") fresh.current = false;
      if (fresh.current && /[0-9.]/.test(token)) {
        fresh.current = false;
        return { ...current, expr: token === "." ? "0." : token };
      }
      fresh.current = false;
      return { ...current, expr: append(current.expr, token) };
    });
  }
  pushRef.current = push;

  useEffect(() => {
    if (!wide || !state.open) return;
    function onKey(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      const token = keyToToken(event.key);
      if (!token) return;
      if ((event.key === "Enter" || event.key === " ") && target?.closest("a, button") && !target.closest(".calc")) return;
      event.preventDefault();
      if (token === "close") {
        setState((current) => ({ ...current, open: false }));
        return;
      }
      pushRef.current(token);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [wide, state.open]);

  useEffect(() => {
    function onResize() {
      const panel = panelRef.current;
      setState((current) => {
        const next = clamp(current.x, current.y, panel?.offsetWidth || 300, panel?.offsetHeight || 430);
        return next.x === current.x && next.y === current.y ? current : { ...current, ...next };
      });
    }
    window.addEventListener("resize", onResize);
    onResize();
    return () => window.removeEventListener("resize", onResize);
  }, []);

  if (!wide) return null;

  const result = evaluateExpression(state.expr);
  const solved = !state.expr || result == null ? "" : "error" in result ? result.error : formatCalc(result.value);
  const preview = solved && solved !== state.expr ? solved : "";

  function onDragStart(event: ReactPointerEvent<HTMLElement>) {
    if ((event.target as HTMLElement).closest("button")) return;
    const handle = event.currentTarget;
    handle.setPointerCapture(event.pointerId);
    dragging.current = true;
    const originX = state.x;
    const originY = state.y;
    const startX = event.clientX;
    const startY = event.clientY;
    const move = (ev: PointerEvent) => {
      const panel = panelRef.current;
      const next = clamp(
        originX + ev.clientX - startX,
        originY + ev.clientY - startY,
        panel?.offsetWidth || 300,
        panel?.offsetHeight || 430
      );
      setState((current) => ({ ...current, ...next }));
    };
    const up = (ev: PointerEvent) => {
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", up);
      handle.removeEventListener("pointercancel", up);
      dragging.current = false;
      const panel = panelRef.current;
      const next = clamp(
        originX + ev.clientX - startX,
        originY + ev.clientY - startY,
        panel?.offsetWidth || 300,
        panel?.offsetHeight || 430
      );
      setState((current) => {
        const saved = { ...current, ...next, open: true };
        saveMemory(KEY, saved);
        return saved;
      });
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", up);
    handle.addEventListener("pointercancel", up);
  }

  if (!state.open) {
    return (
      <button type="button" className="calc-fab" onClick={() => setState((current) => ({ ...current, open: true }))}>
        Calculator
      </button>
    );
  }

  return (
    <section
      ref={panelRef}
      className="calc"
      style={{ left: state.x, top: state.y }}
      role="dialog"
      aria-label="Calculator"
    >
      <header className="calc-handle" onPointerDown={onDragStart}>
        <span role="button" tabIndex={0} aria-label="Drag calculator">
          Calculator
        </span>
        <button type="button" aria-label="Close calculator" onClick={() => setState((current) => ({ ...current, open: false }))}>
          Close
        </button>
      </header>
      <div className="calc-screen">
        <p className="calc-expr">{state.expr || "0"}</p>
        <p className="calc-preview" aria-live="polite">
          {preview}
        </p>
      </div>
      <p className="calc-note">Type on the keyboard. C clears. % divides by 100.</p>
      <div className="calc-keys">
        {KEYS.map((key) => (
          <button
            key={key}
            type="button"
            className={"÷×−+".includes(key) ? "op" : undefined}
            onClick={() => push(key)}
          >
            {key}
          </button>
        ))}
        <button type="button" className="eq" onClick={() => push("=")}>
          =
        </button>
      </div>
    </section>
  );
}
