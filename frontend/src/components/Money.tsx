import { formatVnd } from "../lib/format";

export default function Money({ value }: { value: number }) {
  return (
    <span data-testid="money" className="product-price">
      {formatVnd(value)}
    </span>
  );
}
