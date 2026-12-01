export function remainingSlots(capacity, used) {
  return Math.max(0, capacity - used);
}
