"use client";

interface ChartSkeletonProps {
  /** Height of the skeleton container, e.g. "400px", "100%", "h-[500px]" */
  height?: string;
  /** Label to show inside the skeleton */
  label?: string;
}

/**
 * Elegant dark pulsing skeleton that replaces empty space while TradingView widgets load.
 * Mimics the shape of a financial chart with simulated bars and axis lines.
 */
export function ChartSkeleton({ height = "400px", label = "Se încarcă graficul..." }: ChartSkeletonProps) {
  return (
    <div
      className="relative overflow-hidden rounded-xl border border-border bg-bg-card"
      style={{ height }}
    >
      {/* Simulated chart area */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 gap-1">
        {/* Fake Y-axis labels */}
        <div className="absolute left-3 top-4 bottom-12 flex flex-col justify-between">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="w-8 h-2 rounded bg-border/40"
              style={{ animation: `pulse 2s ease-in-out ${i * 0.15}s infinite` }}
            />
          ))}
        </div>

        {/* Fake candlestick bars */}
        <div className="flex items-end gap-[3px] pl-12 pr-4 h-[60%]">
          {[...Array(40)].map((_, i) => {
            const h = 20 + Math.sin(i * 0.4) * 30 + ((i * 7) % 25);
            return (
              <div
                key={i}
                className="flex-1 rounded-sm bg-gradient-to-t from-accent/15 to-accent/5"
                style={{
                  height: `${h}%`,
                  minWidth: "2px",
                  animation: `pulse 2s ease-in-out ${i * 0.05}s infinite`,
                }}
              />
            );
          })}
        </div>

        {/* Fake X-axis labels */}
        <div className="flex justify-between pl-12 pr-4 mt-2">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="w-10 h-2 rounded bg-border/30"
              style={{ animation: `pulse 2s ease-in-out ${i * 0.2}s infinite` }}
            />
          ))}
        </div>
      </div>

      {/* Center label */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <div className="flex items-center gap-3 px-5 py-2.5 rounded-xl bg-bg/80 backdrop-blur-sm border border-border">
          <div
            className="w-4 h-4 border-2 border-accent border-t-transparent rounded-full"
            style={{ animation: "spin 1s linear infinite" }}
          />
          <span className="text-sm text-text-secondary font-medium">{label}</span>
        </div>
      </div>

      {/* Shimmer sweep */}
      <div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          background: "linear-gradient(90deg, transparent 0%, rgba(0,212,255,0.03) 50%, transparent 100%)",
          animation: "shimmer 2.5s ease-in-out infinite",
        }}
      />
    </div>
  );
}
