import { useEffect, useMemo, useState } from "react";
import { SunburstChart } from "@/components/charts/sunburst-chart";
import { SunburstCenter } from "@/components/charts/sunburst-center";
import { SunburstHint } from "@/components/charts/sunburst-hint";
import { SunburstLabels } from "@/components/charts/sunburst-labels";
import { SunburstSegment } from "@/components/charts/sunburst-segment";
import { buildArcs } from "@/components/charts/sunburst";
import type { SunburstNode } from "@/components/charts/sunburst-data";

/**
 * Keeps the outer ring readable on a dark ground.
 *
 * The chart's default fades to 0.45 by the second ring, which turns the
 * statuses — the more specific half of the answer — into something that reads
 * as disabled rather than nested.
 */
function depthOpacity(depth: number): number {
  return Math.max(0.78, 1 - Math.max(0, depth - 1) * 0.11);
}

/**
 * Annotator, then where their sessions landed.
 *
 * The inner ring is how much each person did and the outer ring is whether it
 * stood up, so a big producer whose work all sits in "Needs rework" shows up
 * as a shape rather than as a figure you have to go looking for. No legend:
 * hovering names a slice and its share. Click one to drill into it, click the
 * centre to come back.
 */
export function AnnotatorBreakdownChart({
  data,
  emptyMessage,
}: {
  data: SunburstNode;
  emptyMessage: string;
}) {
  const { arcs, rootId, total } = useMemo(() => buildArcs(data), [data]);
  const [focusId, setFocusId] = useState(rootId);

  useEffect(() => setFocusId(rootId), [rootId]);

  if (total === 0) {
    return (
      <p className="py-6 text-center text-xs text-muted-foreground">
        {emptyMessage}
      </p>
    );
  }

  const isDrilled = focusId !== rootId;

  return (
    <div className="flex h-full min-h-0 flex-col items-center justify-center gap-2">
      <SunburstChart
        data={data}
        size={260}
        padding={2}
        focusId={focusId}
        onFocusChange={setFocusId}
      >
        {arcs.map((arc) => (
          <SunburstSegment
            index={arc.arcIndex}
            key={arc.id}
            fillOpacity={depthOpacity(arc.depth)}
          />
        ))}
        <SunburstCenter />
        {isDrilled ? <SunburstLabels fontSize={10} /> : null}
        {/* Wider than the chart, centred under it, so a name fits on one line. */}
        <SunburstHint className="relative left-1/2 mt-2 min-h-4 w-max max-w-[min(36rem,90vw)] -translate-x-1/2 truncate text-center text-xs text-muted-foreground">
          {({ hoveredArc, focus }) => {
            if (hoveredArc) {
              const share = Math.round((hoveredArc.value / total) * 100);
              /* Without the root, "Annotators", which every slice shares. */
              return `${hoveredArc.trail.slice(1).join(" › ")} · ${share}%`;
            }
            return focus.depth === 0 ? "" : "Click the centre to zoom out";
          }}
        </SunburstHint>
      </SunburstChart>
    </div>
  );
}
