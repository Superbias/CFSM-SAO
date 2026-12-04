import type { NodeMetrics } from "@/types/cfsm";

type TrafficMetrics = Pick<NodeMetrics, "trafficUpMonthly" | "trafficDownMonthly" | "totalUp" | "totalDown">;
const valid = (n: unknown): n is number => typeof n === "number" && Number.isFinite(n) && n >= 0;

export function summarizeOverviewTraffic(metrics: readonly (TrafficMetrics | null | undefined)[]) {
  let cycle = 0, total = 0, cycleNodes = 0, totalNodes = 0;
  for (const node of metrics) {
    if (!node) continue;
    if (valid(node.trafficUpMonthly) && valid(node.trafficDownMonthly)) {
      cycle += node.trafficUpMonthly + node.trafficDownMonthly;
      cycleNodes++;
    }
    if (valid(node.totalUp) && valid(node.totalDown)) {
      total += node.totalUp + node.totalDown;
      totalNodes++;
    }
  }
  return { cycle: cycleNodes ? cycle : null, total: totalNodes ? total : null,
    cycleNodes, totalNodes, nodes: metrics.length };
}
