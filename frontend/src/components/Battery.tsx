export function BatteryPercent({ value }: { value: number | null }) {
  if (value === null || value === undefined) return <span>—</span>;
  return (
    <span data-testid="battery-percent" className="battery">
      <span className="battery-bar">
        <span
          className="battery-fill"
          style={{ width: `${value}%`, display: "block" }}
        />
      </span>
      {value}%
    </span>
  );
}

export function BatteryFull({ value }: { value: number | null }) {
  if (value === null || value === undefined) return null;
  return (
    <div className="battery" style={{ width: "100%" }}>
      <span className="battery-bar">
        <span
          className="battery-fill"
          style={{ width: `${value}%`, display: "block" }}
        />
      </span>
      <span>{value}%</span>
    </div>
  );
}
