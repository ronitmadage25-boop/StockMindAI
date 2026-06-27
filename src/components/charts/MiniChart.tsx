"use client";

import dynamic from "next/dynamic";
import { useMemo } from "react";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

interface MiniChartProps {
  data: number[];
  positive?: boolean;
  height?: number;
}

export default function MiniChart({ data, positive = true, height = 50 }: MiniChartProps) {
  const color = positive ? "#10B981" : "#EF4444";

  const options = useMemo(
    () => ({
      chart: {
        type: "area" as const,
        sparkline: { enabled: true },
        animations: { enabled: true, speed: 800 },
        background: "transparent",
      },
      stroke: { curve: "smooth" as const, width: 2, colors: [color] },
      fill: {
        type: "gradient",
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.25,
          opacityTo: 0,
          stops: [0, 100],
          colorStops: [
            { offset: 0, color, opacity: 0.3 },
            { offset: 100, color, opacity: 0 },
          ],
        },
      },
      tooltip: { enabled: false },
      grid: { show: false },
      xaxis: { labels: { show: false }, axisBorder: { show: false }, axisTicks: { show: false } },
      yaxis: { show: false },
    }),
    [color]
  );

  const series = useMemo(() => [{ data }], [data]);

  return (
    <div className="w-full overflow-hidden">
      <Chart
        options={options}
        series={series}
        type="area"
        height={height}
        width="100%"
      />
    </div>
  );
}
