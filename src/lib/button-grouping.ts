export const DRAG_THRESHOLD_PX = 8;

export type GroupableTarget = {
  id: string;
  label: string;
  left: number;
  top: number;
  width: number;
  height: number;
  clickCount: number;
  pvCount: number;
  hoverCount: number;
  hoverClickTime: number;
};

export type SelectionRect = {
  left: number;
  top: number;
  width: number;
  height: number;
};

export type GroupStats = {
  count: number;
  clickCount: number;
  clickRate: number;
  clicksPerPv: number;
  hoverClickRate: number;
  avgHoverClickTime: number;
};

export const findIntersectingTargets = (
  targets: GroupableTarget[],
  rect: SelectionRect
): GroupableTarget[] => {
  const right = rect.left + rect.width;
  const bottom = rect.top + rect.height;

  return targets.filter(
    (box) =>
      box.left < right &&
      box.left + box.width > rect.left &&
      box.top < bottom &&
      box.top + box.height > rect.top
  );
};

export const calculateSnappedBoundingBox = (
  selectedTargets: GroupableTarget[],
  padding = 5
): SelectionRect | null => {
  if (selectedTargets.length === 0) return null;

  const bounds = selectedTargets.reduce(
    (acc, box) => ({
      left: Math.min(acc.left, box.left),
      top: Math.min(acc.top, box.top),
      right: Math.max(acc.right, box.left + box.width),
      bottom: Math.max(acc.bottom, box.top + box.height),
    }),
    {
      left: Infinity,
      top: Infinity,
      right: -Infinity,
      bottom: -Infinity,
    }
  );

  return {
    left: bounds.left - padding,
    top: bounds.top - padding,
    width: bounds.right - bounds.left + padding * 2,
    height: bounds.bottom - bounds.top + padding * 2,
  };
};

export const calculateGroupStats = (
  selectedTargets: GroupableTarget[],
  allTargets: GroupableTarget[],
  totalPv: number
): GroupStats => {
  if (selectedTargets.length === 0) {
    return {
      count: 0,
      clickCount: 0,
      clickRate: 0,
      clicksPerPv: 0,
      hoverClickRate: 0,
      avgHoverClickTime: 0,
    };
  }

  const clickCount = selectedTargets.reduce(
    (acc, cur) => acc + cur.clickCount,
    0
  );
  const allClickCount = allTargets.reduce(
    (acc, cur) => acc + cur.clickCount,
    0
  );
  const hoverCount = selectedTargets.reduce(
    (acc, cur) => acc + cur.hoverCount,
    0
  );
  const hoverTimeSum = selectedTargets.reduce(
    (acc, cur) => acc + cur.hoverClickTime,
    0
  );

  return {
    count: selectedTargets.length,
    clickCount,
    clickRate: allClickCount > 0 ? Number(((clickCount / allClickCount) * 100).toFixed(1)) : 0,
    clicksPerPv: totalPv > 0 ? Number(((clickCount / totalPv) * 100).toFixed(1)) : 0,
    hoverClickRate: hoverCount > 0 ? Number(((clickCount / hoverCount) * 100).toFixed(1)) : 0,
    avgHoverClickTime: Number((hoverTimeSum / selectedTargets.length).toFixed(1)),
  };
};
