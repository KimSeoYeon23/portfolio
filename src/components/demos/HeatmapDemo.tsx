"use client";

import * as React from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import {
  CaseStudyPanel,
  ProjectStageHeader,
  type ProjectStageView,
} from "@/components/workbench/CaseStudyPanel";
import {
  DRAG_THRESHOLD_PX,
  calculateGroupStats,
  calculateSnappedBoundingBox,
  findIntersectingTargets,
  type GroupableTarget,
  type SelectionRect,
} from "@/lib/button-grouping";
import { CASE_STUDIES } from "@/lib/mock-data";
import { useWorkbenchStore } from "@/stores/workbench-store";

type OverlayShape = {
  id: number;
  x: number;
  y: number;
  kind: "square" | "plus";
  source?: "user" | "stress";
  pulseDone?: boolean;
  createdAt: number;
  opacity: number;
  fadeStartOpacity?: number;
};

type HeatmapSubMode = "overlay" | "grouping";

const FADE_START_MS = 2000;
const FADE_DURATION_MS = 1000;
const TOTAL_LIFETIME_MS = FADE_START_MS + FADE_DURATION_MS;
const CLICK_PULSE_MS = 320;
const MOVE_SQUARE_SIZE = 16;
const CLICK_PLUS_SIZE = 18;
const POINTER_MOVE_MIN_INTERVAL_MS = 140;
const POINTER_MOVE_MIN_DISTANCE_PX = 18;
const VIEWPORT_WIDTH = 560;
const VIEWPORT_HEIGHT = 330;
const MOCK_TOTAL_PV = 3200;

function getMoveOpacity(density: number) {
  return Math.max(0.1, Math.min(0.45, (density / 100) * 0.42));
}

function getClickOpacity(density: number) {
  return Math.max(0.35, Math.min(1, density / 100 + 0.15));
}

const GROUPABLE_TARGETS: GroupableTarget[] = [
  {
    id: "cta-buy",
    label: "CTA · 지금 구매",
    left: 36,
    top: 118,
    width: 146,
    height: 42,
    clickCount: 642,
    pvCount: 510,
    hoverCount: 1020,
    hoverClickTime: 1.4,
  },
  {
    id: "cta-cart",
    label: "장바구니 담기",
    left: 196,
    top: 118,
    width: 134,
    height: 42,
    clickCount: 384,
    pvCount: 330,
    hoverCount: 790,
    hoverClickTime: 1.9,
  },
  {
    id: "tab-spec",
    label: "상세 스펙",
    left: 36,
    top: 184,
    width: 98,
    height: 32,
    clickCount: 295,
    pvCount: 260,
    hoverCount: 610,
    hoverClickTime: 2.1,
  },
  {
    id: "tab-review",
    label: "구매 후기 (412)",
    left: 146,
    top: 184,
    width: 130,
    height: 32,
    clickCount: 518,
    pvCount: 440,
    hoverCount: 860,
    hoverClickTime: 1.2,
  },
  {
    id: "tab-qna",
    label: "문의 · Q&A",
    left: 288,
    top: 184,
    width: 108,
    height: 32,
    clickCount: 142,
    pvCount: 125,
    hoverCount: 420,
    hoverClickTime: 2.8,
  },
  {
    id: "card-a",
    label: "옵션 A · Pro",
    left: 36,
    top: 238,
    width: 172,
    height: 66,
    clickCount: 430,
    pvCount: 390,
    hoverCount: 820,
    hoverClickTime: 1.7,
  },
  {
    id: "card-b",
    label: "옵션 B · Basic",
    left: 224,
    top: 238,
    width: 172,
    height: 66,
    clickCount: 268,
    pvCount: 240,
    hoverCount: 640,
    hoverClickTime: 2.3,
  },
];

function drawOverlayBase(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  isDark: boolean,
  clickedTarget: { id: string; at: number } | null = null,
  nowMs: number = Date.now()
) {
  ctx.fillStyle = isDark ? "#0c0c0c" : "#f1f1ef";
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = isDark ? "rgba(244, 244, 242, 0.14)" : "#d4d4cf";
  ctx.lineWidth = 1;
  ctx.fillStyle = isDark ? "#1a1a1a" : "#ffffff";
  ctx.fillRect(16, 16, width - 32, 38);
  ctx.strokeRect(16, 16, width - 32, 38);

  ctx.fillStyle = isDark ? "#949490" : "#5a5a57";
  ctx.font = "12px ui-monospace, SFMono-Regular, monospace";
  ctx.fillText("NovaShop · ClickOverlay Target Viewport (Mock)", 28, 39);

  ctx.fillStyle = isDark ? "#f4f4f2" : "#111111";
  ctx.font = "600 14px sans-serif";
  ctx.fillText(
    "NovaPad Air 13 — 사각형(move) · + 마커(click) · 3초 페이드",
    36,
    88
  );

  for (const target of GROUPABLE_TARGETS) {
    const isClicked =
      clickedTarget !== null &&
      clickedTarget.id === target.id &&
      nowMs - clickedTarget.at < CLICK_PULSE_MS;
    ctx.fillStyle = isClicked
      ? isDark
        ? "rgba(240, 100, 73, 0.16)"
        : "rgba(200, 30, 30, 0.1)"
      : isDark
        ? "#1a1a1a"
        : "#ffffff";
    ctx.fillRect(target.left, target.top, target.width, target.height);
    ctx.strokeStyle = isClicked
      ? isDark
        ? "#f06449"
        : "#c81e1e"
      : isDark
        ? "rgba(244, 244, 242, 0.2)"
        : "#d4d4cf";
    ctx.lineWidth = isClicked ? 1.5 : 1;
    ctx.strokeRect(target.left, target.top, target.width, target.height);
    ctx.lineWidth = 1;
    ctx.fillStyle = isDark ? "#f4f4f2" : "#111111";
    ctx.font = "12px sans-serif";
    ctx.fillText(
      target.label,
      target.left + 12,
      target.top + target.height / 2 + 4
    );
  }
}

function drawOverlayShape(
  ctx: CanvasRenderingContext2D,
  shape: OverlayShape,
  isDark: boolean,
  nowMs: number
) {
  ctx.save();
  ctx.globalAlpha = shape.opacity;
  const squareColor = isDark ? "rgba(240, 100, 73, 1)" : "rgba(200, 30, 30, 1)";
  const plusColor = isDark ? "#e8b960" : "#111111";
  const haloColor = isDark
    ? "rgba(12, 12, 12, 0.85)"
    : "rgba(255, 255, 255, 0.9)";

  if (shape.kind === "square") {
    ctx.fillStyle = squareColor;
    ctx.fillRect(
      shape.x - MOVE_SQUARE_SIZE / 2,
      shape.y - MOVE_SQUARE_SIZE / 2,
      MOVE_SQUARE_SIZE,
      MOVE_SQUARE_SIZE
    );
  } else {
    const half = CLICK_PLUS_SIZE / 2;

    ctx.lineCap = "round";
    ctx.strokeStyle = haloColor;
    ctx.lineWidth = 4.8;
    ctx.beginPath();
    ctx.moveTo(shape.x, shape.y - half);
    ctx.lineTo(shape.x, shape.y + half);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(shape.x - half, shape.y);
    ctx.lineTo(shape.x + half, shape.y);
    ctx.stroke();

    ctx.strokeStyle = plusColor;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(shape.x, shape.y - half);
    ctx.lineTo(shape.x, shape.y + half);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(shape.x - half, shape.y);
    ctx.lineTo(shape.x + half, shape.y);
    ctx.stroke();

    if (shape.source === "user") {
      const age = nowMs - shape.createdAt;
      if (age >= 0 && age < CLICK_PULSE_MS) {
        const progress = age / CLICK_PULSE_MS;
        const radius = 6 + progress * 14;
        ctx.globalAlpha = (1 - progress) * 0.75;
        ctx.strokeStyle = plusColor;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(shape.x, shape.y, radius, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }
  ctx.restore();
}

export function HeatmapDemo() {
  const theme = useWorkbenchStore((state) => state.theme);
  const setActiveDemo = useWorkbenchStore((state) => state.setActiveDemo);
  const updateHeatmapTelemetry = useWorkbenchStore(
    (state) => state.updateHeatmapTelemetry
  );

  const [stageView, setStageView] = useState<ProjectStageView>("demo");
  const [subMode, setSubMode] = useState<HeatmapSubMode>("overlay");
  const [mode, setMode] = useState<"before" | "after">("after");
  const [eventsPerSec, setEventsPerSec] = useState<number>(500);
  const [stressRunning, setStressRunning] = useState<boolean>(true);
  const [density, setDensity] = useState<number>(70);
  const [metrics, setMetrics] = useState({
    fps: 60,
    frameMs: 2.1,
    activeShapes: 0,
    idlePaused: false,
    totalEvents: 0,
  });

  const [selectedIds, setSelectedIds] = useState<string[]>([
    "cta-buy",
    "cta-cart",
  ]);
  const [hoveredTargetId, setHoveredTargetId] = useState<string | null>(null);
  const [dragBox, setDragBox] = useState<SelectionRect | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const groupingWrapRef = useRef<HTMLDivElement | null>(null);
  const shapesRef = useRef<OverlayShape[]>([]);
  const pendingMoveRef = useRef<OverlayShape | null>(null);
  const nextShapeIdRef = useRef<number>(1);
  const totalEventsRef = useRef<number>(0);
  const lastDrawTimeRef = useRef<number>(0);
  const rafIdRef = useRef<number | null>(null);
  const stepAndSampleRef = useRef<(now: number) => void>(() => {});
  const loopStatsRef = useRef({
    lastSample: 0,
    frameCounter: 0,
  });
  const cachedTargetsRef = useRef<Map<string, GroupableTarget>>(
    new Map(GROUPABLE_TARGETS.map((t) => [t.id, t]))
  );
  const dragOriginRef = useRef<{ x: number; y: number } | null>(null);
  const lastPointerMoveRef = useRef<{ x: number; y: number; at: number } | null>(
    null
  );
  const lastClickedTargetRef = useRef<{ id: string; at: number } | null>(null);

  const selectedTargets = useMemo(
    () => GROUPABLE_TARGETS.filter((t) => selectedIds.includes(t.id)),
    [selectedIds]
  );

  const snappedBox = useMemo(
    () => calculateSnappedBoundingBox(selectedTargets, 5),
    [selectedTargets]
  );

  const groupStats = useMemo(
    () => calculateGroupStats(selectedTargets, GROUPABLE_TARGETS, MOCK_TOTAL_PV),
    [selectedTargets]
  );

  useEffect(() => {
    updateHeatmapTelemetry({ groupCount: selectedIds.length });
  }, [selectedIds.length, updateHeatmapTelemetry]);

  const redrawOverlay = useCallback(
    (nowMs: number = Date.now()) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const start = performance.now();
      const isDark = theme === "dark";
      drawOverlayBase(
        ctx,
        canvas.width,
        canvas.height,
        isDark,
        lastClickedTargetRef.current,
        nowMs
      );

      const shapes = shapesRef.current;
      for (let i = 0; i < shapes.length; i += 1) {
        if (shapes[i].kind === "square") {
          drawOverlayShape(ctx, shapes[i], isDark, nowMs);
        }
      }
      for (let i = 0; i < shapes.length; i += 1) {
        if (shapes[i].kind === "plus") {
          drawOverlayShape(ctx, shapes[i], isDark, nowMs);
        }
      }

      lastDrawTimeRef.current = performance.now() - start;
    },
    [theme]
  );

  const stopAnimationLoop = useCallback(() => {
    if (rafIdRef.current !== null) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
  }, []);

  const stepAndSample = useCallback(
    (now: number) => {
      let hasChanges = false;
      const moveOpacity = getMoveOpacity(density);
      const clickOpacity = getClickOpacity(density);

      if (mode === "after" && pendingMoveRef.current) {
        shapesRef.current.push(pendingMoveRef.current);
        pendingMoveRef.current = null;
        if (shapesRef.current.length > 260) {
          shapesRef.current.splice(0, shapesRef.current.length - 260);
        }
        hasChanges = true;
      }

      const wallNow = Date.now();
      const shapes = shapesRef.current;
      for (let i = 0; i < shapes.length; i += 1) {
        const s = shapes[i];
        const age = wallNow - s.createdAt;
        if (age >= TOTAL_LIFETIME_MS) {
          s.opacity = 0;
          hasChanges = true;
        } else if (age >= FADE_START_MS) {
          if (s.fadeStartOpacity === undefined) {
            s.fadeStartOpacity = s.opacity;
          }
          const progress = (age - FADE_START_MS) / FADE_DURATION_MS;
          s.opacity = s.fadeStartOpacity * (1 - progress);
          hasChanges = true;
        } else if (s.fadeStartOpacity === undefined) {
          const nextOpacity = s.kind === "square" ? moveOpacity : clickOpacity;
          if (Math.abs(s.opacity - nextOpacity) > 0.001) {
            s.opacity = nextOpacity;
            hasChanges = true;
          }
        }

        if (s.kind === "plus" && s.source === "user") {
          if (age < CLICK_PULSE_MS) {
            hasChanges = true;
          } else if (!s.pulseDone) {
            s.pulseDone = true;
            hasChanges = true;
          }
        }
      }

      if (lastClickedTargetRef.current) {
        if (wallNow - lastClickedTargetRef.current.at < CLICK_PULSE_MS) {
          hasChanges = true;
        } else {
          lastClickedTargetRef.current = null;
          hasChanges = true;
        }
      }

      const beforeLen = shapes.length;
      shapesRef.current = shapes.filter((s) => s.opacity > 0.001);
      if (shapesRef.current.length !== beforeLen) {
        hasChanges = true;
      }

      if (hasChanges) {
        redrawOverlay(wallNow);
      }

      const stats = loopStatsRef.current;
      stats.frameCounter += 1;
      if (stats.lastSample === 0) {
        stats.lastSample = now;
      }

      if (now - stats.lastSample >= 250) {
        const elapsedSec = (now - stats.lastSample) / 1000;
        const measuredFps = Math.min(
          60,
          Math.max(12, Math.round(stats.frameCounter / elapsedSec))
        );
        const reportedFps =
          mode === "before"
            ? Math.max(18, measuredFps - Math.round(eventsPerSec / 45))
            : measuredFps;
        const frameMs =
          mode === "before"
            ? Number(((eventsPerSec / 100) * 1.9 + lastDrawTimeRef.current).toFixed(1))
            : Number(Math.max(1.1, lastDrawTimeRef.current).toFixed(1));

        const willIdleStop =
          mode === "after" &&
          !stressRunning &&
          shapesRef.current.length === 0 &&
          pendingMoveRef.current === null;

        setMetrics({
          fps: reportedFps,
          frameMs,
          activeShapes: shapesRef.current.length,
          idlePaused: willIdleStop,
          totalEvents: totalEventsRef.current,
        });

        updateHeatmapTelemetry({
          mode,
          fps: reportedFps,
          frameMs,
          eventsPerSec,
        });

        stats.frameCounter = 0;
        stats.lastSample = now;

        if (willIdleStop) {
          stopAnimationLoop();
          return;
        }
      }

      rafIdRef.current = window.requestAnimationFrame((nextNow) =>
        stepAndSampleRef.current(nextNow)
      );
    },
    [
      density,
      eventsPerSec,
      mode,
      redrawOverlay,
      stopAnimationLoop,
      stressRunning,
      updateHeatmapTelemetry,
    ]
  );

  useEffect(() => {
    stepAndSampleRef.current = stepAndSample;
  }, [stepAndSample]);

  const ensureAnimationLoop = useCallback(() => {
    if (rafIdRef.current !== null) return;
    loopStatsRef.current.lastSample = performance.now();
    loopStatsRef.current.frameCounter = 0;
    rafIdRef.current = window.requestAnimationFrame((nextNow) =>
      stepAndSampleRef.current(nextNow)
    );
  }, []);

  useEffect(() => {
    if (stageView === "demo" && subMode === "overlay") {
      redrawOverlay();
    }
  }, [redrawOverlay, stageView, subMode]);

  useEffect(() => {
    if (stageView !== "demo" || subMode !== "overlay") {
      stopAnimationLoop();
      return;
    }
    if (stressRunning || shapesRef.current.length > 0) {
      ensureAnimationLoop();
    }
    return () => stopAnimationLoop();
  }, [ensureAnimationLoop, stopAnimationLoop, stressRunning, stageView, subMode]);

  useEffect(() => {
    if (!stressRunning || stageView !== "demo" || subMode !== "overlay") return;

    const tickMs = 50;
    const perTick = Math.max(1, Math.round((eventsPerSec * tickMs) / 1000));

    const timer = window.setInterval(() => {
      const moveOpacity = getMoveOpacity(density);
      const clickOpacity = getClickOpacity(density);

      for (let i = 0; i < perTick; i += 1) {
        const anchor =
          GROUPABLE_TARGETS[
            Math.floor(Math.random() * GROUPABLE_TARGETS.length)
          ];
        const x = anchor.left + Math.random() * anchor.width;
        const y = anchor.top + Math.random() * anchor.height;
        const isClick = i % 10 === 0;
        const shape: OverlayShape = {
          id: nextShapeIdRef.current++,
          x,
          y,
          kind: isClick ? "plus" : "square",
          source: "stress",
          createdAt: Date.now(),
          opacity: isClick ? clickOpacity : moveOpacity,
        };
        totalEventsRef.current += 1;

        if (mode === "before") {
          let acc = 0;
          for (let j = 0; j < 280; j += 1) {
            acc += (j * 13) % 7;
          }
          if (acc >= 0) {
            shapesRef.current.push(shape);
            if (shapesRef.current.length > 260) {
              shapesRef.current.splice(0, shapesRef.current.length - 260);
            }
          }
          if (i === perTick - 1) {
            redrawOverlay();
          }
        } else {
          cachedTargetsRef.current.get(anchor.id);
          if (isClick) {
            shapesRef.current.push(shape);
            if (shapesRef.current.length > 260) {
              shapesRef.current.splice(0, shapesRef.current.length - 260);
            }
          } else {
            pendingMoveRef.current = shape;
          }
        }
      }
      ensureAnimationLoop();
    }, tickMs);

    return () => window.clearInterval(timer);
  }, [
    density,
    ensureAnimationLoop,
    eventsPerSec,
    mode,
    redrawOverlay,
    stageView,
    stressRunning,
    subMode,
  ]);

  function getOverlayCoords(e: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  function handleOverlayMove(e: React.PointerEvent<HTMLCanvasElement>) {
    setActiveDemo("heatmap");
    const { x, y } = getOverlayCoords(e);
    const now = Date.now();
    const last = lastPointerMoveRef.current;
    if (last) {
      const elapsed = now - last.at;
      const dist = Math.hypot(x - last.x, y - last.y);
      if (
        elapsed < POINTER_MOVE_MIN_INTERVAL_MS ||
        dist < POINTER_MOVE_MIN_DISTANCE_PX
      ) {
        return;
      }
    }
    lastPointerMoveRef.current = { x, y, at: now };

    const shape: OverlayShape = {
      id: nextShapeIdRef.current++,
      x,
      y,
      kind: "square",
      source: "user",
      createdAt: now,
      opacity: getMoveOpacity(density),
    };
    totalEventsRef.current += 1;

    if (mode === "before") {
      shapesRef.current.push(shape);
      if (shapesRef.current.length > 260) {
        shapesRef.current.splice(0, shapesRef.current.length - 260);
      }
      redrawOverlay(now);
    } else {
      pendingMoveRef.current = shape;
    }
    ensureAnimationLoop();
  }

  function handleOverlayClick(e: React.PointerEvent<HTMLCanvasElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    setActiveDemo("heatmap");
    const { x, y } = getOverlayCoords(e);
    const now = Date.now();
    const hitTarget = GROUPABLE_TARGETS.find(
      (target) =>
        x >= target.left &&
        x <= target.left + target.width &&
        y >= target.top &&
        y <= target.top + target.height
    );
    if (hitTarget) {
      lastClickedTargetRef.current = { id: hitTarget.id, at: now };
    }

    shapesRef.current.push({
      id: nextShapeIdRef.current++,
      x,
      y,
      kind: "plus",
      source: "user",
      createdAt: now,
      opacity: getClickOpacity(density),
    });
    if (shapesRef.current.length > 260) {
      shapesRef.current.splice(0, shapesRef.current.length - 260);
    }
    totalEventsRef.current += 1;
    setMetrics((prev) => ({
      ...prev,
      activeShapes: shapesRef.current.length,
      totalEvents: totalEventsRef.current,
      idlePaused: false,
    }));
    redrawOverlay(now);
    ensureAnimationLoop();
  }

  function handleOverlayReset() {
    shapesRef.current = [];
    pendingMoveRef.current = null;
    lastPointerMoveRef.current = null;
    lastClickedTargetRef.current = null;
    totalEventsRef.current = 0;
    redrawOverlay();
    setMetrics((prev) => ({
      ...prev,
      activeShapes: 0,
      totalEvents: 0,
      idlePaused: mode === "after" && !stressRunning,
    }));
  }

  function getGroupingCoords(e: React.PointerEvent<HTMLDivElement>) {
    const el = groupingWrapRef.current;
    if (!el) return { x: 0, y: 0 };
    const rect = el.getBoundingClientRect();
    return {
      x: Math.max(
        0,
        Math.min(
          VIEWPORT_WIDTH,
          ((e.clientX - rect.left) / rect.width) * VIEWPORT_WIDTH
        )
      ),
      y: Math.max(
        0,
        Math.min(
          VIEWPORT_HEIGHT,
          ((e.clientY - rect.top) / rect.height) * VIEWPORT_HEIGHT
        )
      ),
    };
  }

  function handleGroupingPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if ((e.target as HTMLElement).closest("[data-remove-coord='true']")) {
      return;
    }
    setActiveDemo("heatmap");
    const origin = getGroupingCoords(e);
    dragOriginRef.current = origin;
    setDragBox({ left: origin.x, top: origin.y, width: 0, height: 0 });
  }

  function handleGroupingPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const origin = dragOriginRef.current;
    if (!origin) return;
    const cur = getGroupingCoords(e);
    const dist = Math.hypot(cur.x - origin.x, cur.y - origin.y);
    if (dist <= DRAG_THRESHOLD_PX) return;

    const nextRect: SelectionRect = {
      left: Math.min(origin.x, cur.x),
      top: Math.min(origin.y, cur.y),
      width: Math.abs(cur.x - origin.x),
      height: Math.abs(cur.y - origin.y),
    };
    setDragBox(nextRect);

    const hits = findIntersectingTargets(GROUPABLE_TARGETS, nextRect);
    setSelectedIds(hits.map((h) => h.id));
  }

  function handleGroupingPointerUp() {
    dragOriginRef.current = null;
    setDragBox(null);
  }

  function handleRemoveTarget(id: string) {
    setSelectedIds((prev) => prev.filter((item) => item !== id));
    setHoveredTargetId(null);
  }

  return (
    <div id="demo-heatmap" className="space-y-5">
      <ProjectStageHeader
        title="뷰저블 히트맵 · 실시간 오버레이 & 드래그 버튼 그룹핑"
        impact={
          <>
            ScriptDuration <span className="font-mono">-17.1%</span> · TaskDuration{" "}
            <span className="font-mono">-15.1%</span> · 드래그 임계값{" "}
            <span className="font-mono">8px</span> 스냅
          </>
        }
        view={stageView}
        onChangeView={setStageView}
      />

      {stageView === "case" ? (
        <CaseStudyPanel item={CASE_STUDIES.heatmap} />
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--wb-hairline)] pb-3">
            <div className="flex items-center gap-5 text-xs">
              <button
                type="button"
                onClick={() => setSubMode("overlay")}
                className={
                  subMode === "overlay"
                    ? "cursor-pointer border-b-2 border-[var(--wb-accent)] pb-1 font-semibold text-[var(--wb-ink)]"
                    : "cursor-pointer border-b-2 border-transparent pb-1 text-[var(--wb-muted)] transition-colors hover:text-[var(--wb-ink)]"
                }
              >
                실시간 오버레이 (realtime-heatmap)
              </button>
              <button
                type="button"
                onClick={() => setSubMode("grouping")}
                className={
                  subMode === "grouping"
                    ? "cursor-pointer border-b-2 border-[var(--wb-accent)] pb-1 font-semibold text-[var(--wb-ink)]"
                    : "cursor-pointer border-b-2 border-transparent pb-1 text-[var(--wb-muted)] transition-colors hover:text-[var(--wb-ink)]"
                }
              >
                드래그 버튼 그룹핑 (dream)
              </button>
            </div>

            {subMode === "overlay" ? (
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <Switch
                    id="heatmap-opt-switch"
                    checked={mode === "after"}
                    onCheckedChange={(checked) =>
                      setMode(checked ? "after" : "before")
                    }
                    aria-label="최적화 파이프라인 전환"
                  />
                  <label
                    htmlFor="heatmap-opt-switch"
                    className="cursor-pointer whitespace-nowrap text-xs font-medium text-[var(--wb-ink)]"
                  >
                    {mode === "after"
                      ? "After · rAF + Cache + Idle"
                      : "Before · 즉시 Draw + 탐색"}
                  </label>
                </div>

                <div className="flex items-center gap-1">
                  {[100, 500, 1000].map((rate) => (
                    <Button
                      key={rate}
                      type="button"
                      size="sm"
                      variant={eventsPerSec === rate ? "default" : "outline"}
                      onClick={() => setEventsPerSec(rate)}
                      className="h-7 px-2 font-mono text-[11px]"
                    >
                      {rate}/s
                    </Button>
                  ))}
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setStressRunning((prev) => !prev)}
                    className="h-7 px-2.5 text-xs"
                  >
                    {stressRunning ? "부하 일시정지" : "부하 재개"}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={handleOverlayReset}
                    aria-label="오버레이 초기화"
                    className="h-7 px-2"
                  >
                    <RotateCcw className="size-3.5" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            ) : (
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setSelectedIds([])}
                className="h-7 px-2.5 text-xs"
              >
                선택 초기화
              </Button>
            )}
          </div>

          {subMode === "overlay" ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 border-b border-[var(--wb-hairline)] pb-4 sm:grid-cols-4">
                <div>
                  <div className="text-[11px] text-[var(--wb-muted)]">FPS</div>
                  <div
                    className={
                      metrics.fps >= 50
                        ? "font-mono text-lg font-bold text-[var(--wb-pass)]"
                        : "font-mono text-lg font-bold text-[var(--wb-fail)]"
                    }
                  >
                    {metrics.fps} <span className="font-sans text-xs font-medium">fps</span>
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[var(--wb-muted)]">
                    프레임 비용
                  </div>
                  <div
                    className={
                      metrics.frameMs <= 16.6
                        ? "font-mono text-lg font-bold text-[var(--wb-pass)]"
                        : "font-mono text-lg font-bold text-[var(--wb-warn)]"
                    }
                  >
                    {metrics.frameMs} <span className="font-sans text-xs font-medium">ms</span>
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[var(--wb-muted)]">
                    활성 도형 (3초 수명)
                  </div>
                  <div className="font-mono text-lg font-bold text-[var(--wb-ink)]">
                    {metrics.activeShapes}
                    <span className="font-sans text-xs font-medium">개</span>
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[var(--wb-muted)]">
                    rAF 루프 상태
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-[var(--wb-ink)]">
                    {metrics.idlePaused ? "유휴 중지됨" : "활성 렌더링"}
                  </div>
                </div>
              </div>

              <div className="mx-auto max-w-[680px] overflow-hidden rounded border border-[var(--wb-hairline)]">
                <canvas
                  ref={canvasRef}
                  width={VIEWPORT_WIDTH}
                  height={VIEWPORT_HEIGHT}
                  onPointerMove={handleOverlayMove}
                  onPointerDown={handleOverlayClick}
                  onPointerLeave={() => {
                    lastPointerMoveRef.current = null;
                  }}
                  className="block h-auto w-full cursor-crosshair touch-none"
                  aria-label="실시간 클릭·무브 오버레이 캔버스"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--wb-hairline)] pt-3 text-xs text-[var(--wb-muted)]">
                <div className="flex min-w-[200px] flex-1 items-center gap-3">
                  <span>
                    맵 농도 <strong className="font-mono text-[var(--wb-ink)]">{density}%</strong>
                  </span>
                  <Slider
                    value={[density]}
                    min={20}
                    max={100}
                    step={5}
                    onValueChange={(val) => setDensity(val[0] ?? 70)}
                    aria-label="오버레이 농도 조절"
                    className="max-w-[200px]"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <span>
                    누적{" "}
                    <strong className="font-mono text-[var(--wb-ink)]">
                      {metrics.totalEvents.toLocaleString()}
                    </strong>
                    건
                  </span>
                  <Badge variant={mode === "after" ? "pass" : "warn"}>
                    {mode === "after" ? "rAF 스로틀링" : "동기 재그리기"}
                  </Badge>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-xs leading-relaxed text-[var(--wb-muted)]">
                빈 공간을 <strong className="font-mono text-[var(--wb-ink)]">8px</strong> 이상
                드래그하면 겹친 버튼 외곽에{" "}
                <strong className="text-[var(--wb-ink)]">단일 그룹 박스</strong>가 스냅됩니다.
                선택된 버튼을 클릭하면 X 제외 후 박스가 재계산됩니다.
              </p>

              <div
                ref={groupingWrapRef}
                onPointerDown={handleGroupingPointerDown}
                onPointerMove={handleGroupingPointerMove}
                onPointerUp={handleGroupingPointerUp}
                onPointerLeave={handleGroupingPointerUp}
                className="relative mx-auto aspect-[560/330] w-full max-w-[760px] select-none overflow-hidden rounded border border-[var(--wb-hairline)] bg-[var(--wb-elevated)] cursor-crosshair touch-none"
              >
                <div className="pointer-events-none absolute left-[2.8%] right-[2.8%] top-[4.8%] flex h-[11.5%] items-center border border-[var(--wb-hairline)] bg-[var(--wb-panel)] px-3 font-mono text-[11px] text-[var(--wb-muted)]">
                  NovaShop · HeatmapGrouping Viewport (8px threshold · 5px snap padding)
                </div>

                <div className="pointer-events-none absolute left-[6.4%] top-[21.8%] text-sm font-semibold text-[var(--wb-ink)]">
                  NovaPad Air 13 — 드래그로 버튼 영역을 감싸 보세요
                </div>

                {GROUPABLE_TARGETS.map((target) => {
                  const isSelected = selectedIds.includes(target.id);
                  const isHovered = hoveredTargetId === target.id;
                  return (
                    <div
                      key={target.id}
                      data-remove-coord={isSelected ? "true" : undefined}
                      onMouseEnter={() => {
                        if (isSelected) setHoveredTargetId(target.id);
                      }}
                      onMouseLeave={() => setHoveredTargetId(null)}
                      onClick={() => {
                        if (isSelected) handleRemoveTarget(target.id);
                      }}
                      style={{
                        left: `${(target.left / VIEWPORT_WIDTH) * 100}%`,
                        top: `${(target.top / VIEWPORT_HEIGHT) * 100}%`,
                        width: `${(target.width / VIEWPORT_WIDTH) * 100}%`,
                        height: `${(target.height / VIEWPORT_HEIGHT) * 100}%`,
                      }}
                      className={
                        isSelected
                          ? "absolute z-10 flex cursor-pointer items-center justify-center rounded-sm border border-[var(--wb-accent)] bg-[var(--wb-accent)]/14 px-2 text-center text-xs font-medium text-[var(--wb-ink)] transition-colors"
                          : "pointer-events-none absolute flex items-center justify-center rounded-sm border border-[var(--wb-hairline)] bg-[var(--wb-panel)] px-2 text-center text-xs text-[var(--wb-muted)]"
                      }
                    >
                      <span className="truncate">{target.label}</span>
                      {isSelected && isHovered && (
                        <svg
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 h-full w-full"
                        >
                          <line
                            x1="0"
                            y1="0"
                            x2="100%"
                            y2="100%"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="text-[var(--wb-fail)]"
                          />
                          <line
                            x1="0"
                            y1="100%"
                            x2="100%"
                            y2="0"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="text-[var(--wb-fail)]"
                          />
                        </svg>
                      )}
                    </div>
                  );
                })}

                {snappedBox && (
                  <div
                    style={{
                      left: `${(snappedBox.left / VIEWPORT_WIDTH) * 100}%`,
                      top: `${(snappedBox.top / VIEWPORT_HEIGHT) * 100}%`,
                      width: `${(snappedBox.width / VIEWPORT_WIDTH) * 100}%`,
                      height: `${(snappedBox.height / VIEWPORT_HEIGHT) * 100}%`,
                    }}
                    className="pointer-events-none absolute z-20 border border-dashed border-[var(--wb-accent)] bg-[var(--wb-accent)]/5"
                  >
                    <span className="absolute -top-5 left-0 bg-[var(--wb-panel)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--wb-accent)]">
                      Group ({groupStats.count})
                    </span>
                  </div>
                )}

                {dragBox && dragBox.width > 0 && (
                  <div
                    style={{
                      left: `${(dragBox.left / VIEWPORT_WIDTH) * 100}%`,
                      top: `${(dragBox.top / VIEWPORT_HEIGHT) * 100}%`,
                      width: `${(dragBox.width / VIEWPORT_WIDTH) * 100}%`,
                      height: `${(dragBox.height / VIEWPORT_HEIGHT) * 100}%`,
                    }}
                    className="pointer-events-none absolute z-30 border border-dashed border-[var(--wb-ink)] bg-[var(--wb-ink)]/10"
                  />
                )}
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-[var(--wb-hairline)] pt-4 sm:grid-cols-5">
                <div>
                  <div className="text-[11px] text-[var(--wb-muted)]">
                    그룹 클릭 수
                  </div>
                  <div className="font-mono text-base font-bold text-[var(--wb-ink)]">
                    {groupStats.clickCount.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[var(--wb-muted)]">클릭률</div>
                  <div className="font-mono text-base font-bold text-[var(--wb-accent)]">
                    {groupStats.clickRate}%
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[var(--wb-muted)]">
                    PV당 클릭
                  </div>
                  <div className="font-mono text-base font-bold text-[var(--wb-ink)]">
                    {groupStats.clicksPerPv}%
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[var(--wb-muted)]">
                    Hover→Click
                  </div>
                  <div className="font-mono text-base font-bold text-[var(--wb-ink)]">
                    {groupStats.hoverClickRate}%
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[var(--wb-muted)]">
                    평균 전환시간
                  </div>
                  <div className="font-mono text-base font-bold text-[var(--wb-ink)]">
                    {groupStats.avgHoverClickTime}s
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
