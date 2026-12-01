/** The number a work order is shown with, for example `OS-0042`. */
export function formatOrderNumber(sequence: number): string {
  return `OS-${String(sequence).padStart(3, "0")}`;
}
