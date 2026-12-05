export function BatteryPercent({ value }: { value: number | null }) {
  if (value === null || value === undefined)
    return <span aria-label="Không có pin">—</span>;
  const low = value < 60;
  return (
    <span
      data-testid="battery-percent"
      className={`battery${low ? " battery-low" : ""}`}
      aria-label={`Độ khỏe pin ${value} phần trăm`}
    >
      <span className="battery-bar" aria-hidden="true">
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
  const low = value < 60;
  return (
    <div
      className={`battery battery-full${low ? " battery-low" : ""}`}
      aria-label={`Độ khỏe pin ${value} phần trăm`}
    >
      <span className="battery-bar" aria-hidden="true">
        <span
          className="battery-fill"
          style={{ width: `${value}%`, display: "block" }}
        />
      </span>
      <span>{value}%</span>
    </div>
  );
}
