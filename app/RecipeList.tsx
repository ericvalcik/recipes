"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { RECIPES } from "./recipes-data";
import { RecipeRow, type TimerView } from "./RecipeRow";

type TimerKey = string;

type TimerState = {
  originalSeconds: number;
  left: number;
  running: boolean;
};

const timerKey = (recipeId: string, stepIndex: number): TimerKey =>
  `${recipeId}:${stepIndex}`;

const parseKey = (key: TimerKey) => {
  const [recipeId, idx] = key.split(":");
  return { recipeId, stepIndex: Number(idx) };
};

interface WindowWithWebkitAudio extends Window {
  webkitAudioContext?: typeof AudioContext;
}

interface IOSNavigator extends Navigator {
  standalone?: boolean;
}

export function RecipeList() {
  const [openSet, setOpenSet] = useState<Set<string>>(() => new Set());
  const [servings, setServings] = useState<Record<string, number>>(() =>
    Object.fromEntries(RECIPES.map((r) => [r.id, r.baseServings])),
  );
  const [timers, setTimers] = useState<Map<TimerKey, TimerState>>(
    () => new Map(),
  );

  const audioRef = useRef<AudioContext | null>(null);
  const wakeLockRef = useRef<WakeLockSentinel | null>(null);
  const swRegRef = useRef<ServiceWorkerRegistration | null>(null);

  // ── audio (primed on first user gesture) ────────────────────────────────
  const ensureAudio = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!audioRef.current) {
      const Ctor =
        window.AudioContext ??
        (window as WindowWithWebkitAudio).webkitAudioContext;
      if (!Ctor) return null;
      audioRef.current = new Ctor();
    }
    if (audioRef.current.state === "suspended") {
      audioRef.current.resume().catch(() => {});
    }
    return audioRef.current;
  }, []);

  const playBeep = useCallback(() => {
    const ctx = audioRef.current;
    if (!ctx) return;
    const now = ctx.currentTime;
    const tone = (freq: number, start: number, duration: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, now + start);
      gain.gain.linearRampToValueAtTime(0.18, now + start + 0.02);
      gain.gain.linearRampToValueAtTime(0, now + start + duration);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + duration);
    };
    tone(880, 0, 0.18);
    tone(880, 0.25, 0.18);
  }, []);

  const buzz = useCallback(() => {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate([200, 100, 200]);
    }
  }, []);

  // ── service worker registration ─────────────────────────────────────────
  useEffect(() => {
    if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) {
      return;
    }
    let cancelled = false;
    navigator.serviceWorker
      .register("/sw.js", { scope: "/", updateViaCache: "none" })
      .then((reg) => {
        if (!cancelled) swRegRef.current = reg;
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  // ── listen for "tap notification" messages from the SW ──────────────────
  useEffect(() => {
    if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) {
      return;
    }
    const onMsg = (event: MessageEvent) => {
      const data = event.data as
        | { type?: string; timerKey?: string }
        | undefined;
      if (!data || data.type !== "timer-acknowledged") return;
      const key = data.timerKey;
      if (!key) return;
      setTimers((prev) => {
        const t = prev.get(key);
        if (!t) return prev;
        const next = new Map(prev);
        next.set(key, {
          originalSeconds: t.originalSeconds,
          left: t.originalSeconds,
          running: false,
        });
        return next;
      });
    };
    navigator.serviceWorker.addEventListener("message", onMsg);
    return () => {
      navigator.serviceWorker.removeEventListener("message", onMsg);
    };
  }, []);

  // ── notification permission (request on first user gesture) ─────────────
  const requestNotificationsIfNeeded = useCallback(() => {
    if (typeof window === "undefined") return;
    if (!("Notification" in window)) return;
    if (Notification.permission !== "default") return;
    const ua = navigator.userAgent;
    const isIOS = /iPad|iPhone|iPod/.test(ua);
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as IOSNavigator).standalone === true;
    // iOS Safari only delivers notifications inside an installed PWA. Asking
    // permission outside that context is a wasted dialog with no fallback.
    if (isIOS && !isStandalone) return;
    Notification.requestPermission().catch(() => {});
  }, []);

  const showTimerDoneNotification = useCallback((key: TimerKey) => {
    if (typeof window === "undefined") return;
    if (!("Notification" in window)) return;
    if (Notification.permission !== "granted") return;
    const reg = swRegRef.current;
    if (!reg) return;
    const { recipeId, stepIndex } = parseKey(key);
    const recipe = RECIPES.find((r) => r.id === recipeId);
    if (!recipe) return;
    const step = recipe.steps[stepIndex];
    if (!step) return;
    const headline = step.text.split(".")[0].trim();
    reg
      .showNotification(`${headline} — done`, {
        body: recipe.title,
        tag: key,
        data: { timerKey: key },
        icon: "/icon",
        badge: "/icon",
      })
      .catch(() => {});
  }, []);

  // ── ticker ──────────────────────────────────────────────────────────────
  const hasRunning = useMemo(
    () =>
      Array.from(timers.values()).some((t) => t.running && t.left > 0),
    [timers],
  );

  useEffect(() => {
    if (!hasRunning) return;
    const id = setInterval(() => {
      const firedKeys: TimerKey[] = [];
      setTimers((prev) => {
        const next = new Map(prev);
        for (const [k, t] of next) {
          if (!t.running || t.left === 0) continue;
          const newLeft = t.left - 1;
          if (newLeft <= 0) {
            next.set(k, { ...t, left: 0, running: false });
            firedKeys.push(k);
          } else {
            next.set(k, { ...t, left: newLeft });
          }
        }
        return next;
      });
      if (firedKeys.length > 0) {
        playBeep();
        buzz();
        firedKeys.forEach(showTimerDoneNotification);
      }
    }, 1000);
    return () => clearInterval(id);
  }, [hasRunning, playBeep, buzz, showTimerDoneNotification]);

  // ── screen wake lock ────────────────────────────────────────────────────
  useEffect(() => {
    if (!hasRunning) {
      const lock = wakeLockRef.current;
      if (lock) {
        lock.release().catch(() => {});
        wakeLockRef.current = null;
      }
      return;
    }
    let cancelled = false;
    const acquire = async () => {
      if (cancelled) return;
      if (typeof navigator === "undefined" || !("wakeLock" in navigator)) return;
      try {
        const lock = await navigator.wakeLock.request("screen");
        if (cancelled) {
          lock.release().catch(() => {});
          return;
        }
        wakeLockRef.current = lock;
      } catch {
        // denied or unsupported; ignore
      }
    };
    acquire();
    const onVisibility = () => {
      if (
        document.visibilityState === "visible" &&
        hasRunning &&
        !wakeLockRef.current
      ) {
        acquire();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", onVisibility);
      const lock = wakeLockRef.current;
      if (lock) {
        lock.release().catch(() => {});
        wakeLockRef.current = null;
      }
    };
  }, [hasRunning]);

  // ── handlers ────────────────────────────────────────────────────────────
  const toggleRow = useCallback((id: string) => {
    setOpenSet((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const setRecipeServings = useCallback((id: string, value: number) => {
    setServings((prev) => ({ ...prev, [id]: value }));
  }, []);

  const onTimerTap = useCallback(
    (recipeId: string, stepIndex: number, seconds: number) => {
      ensureAudio();
      requestNotificationsIfNeeded();
      const key = timerKey(recipeId, stepIndex);
      setTimers((prev) => {
        const next = new Map(prev);
        const t = next.get(key);
        if (!t) {
          next.set(key, {
            originalSeconds: seconds,
            left: seconds,
            running: true,
          });
        } else if (t.left === 0) {
          next.set(key, {
            originalSeconds: t.originalSeconds,
            left: t.originalSeconds,
            running: false,
          });
        } else {
          next.set(key, { ...t, running: !t.running });
        }
        return next;
      });
    },
    [ensureAudio, requestNotificationsIfNeeded],
  );

  return (
    <>
      {RECIPES.map((r) => {
        const getTimer = (stepIndex: number): TimerView | undefined => {
          const t = timers.get(timerKey(r.id, stepIndex));
          if (!t) return undefined;
          return { left: t.left, running: t.running };
        };
        return (
          <RecipeRow
            key={r.id}
            recipe={r}
            isOpen={openSet.has(r.id)}
            onToggle={() => toggleRow(r.id)}
            servings={servings[r.id] ?? r.baseServings}
            onServingsChange={(v) => setRecipeServings(r.id, v)}
            getTimer={getTimer}
            onTimerTap={(stepIndex, seconds) =>
              onTimerTap(r.id, stepIndex, seconds)
            }
          />
        );
      })}
    </>
  );
}
