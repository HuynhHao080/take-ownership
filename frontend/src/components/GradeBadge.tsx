import { GRADE_MEANING } from "../lib/format";

export default function GradeBadge({ grade }: { grade: string }) {
  return (
    <span data-testid={`grade-badge-${grade}`} className={`grade-badge grade-${grade}`}>
      {grade} · {GRADE_MEANING[grade] ?? ""}
    </span>
  );
}
