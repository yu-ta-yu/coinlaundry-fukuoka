// Advice, not a guarantee that a particular item can go in a particular machine.
export function chooseFutonRoute({ item, care, carry }) {
  if (!["duvet", "futon", "unknown"].includes(item) ||
      !["machine", "wash-only", "check"].includes(care) ||
      !["yes", "no"].includes(carry)) return null;

  if (item === "unknown" || care === "check") return "confirm";
  if (carry === "no") return item === "futon" ? "delivery" : "cleaner";
  if (care === "wash-only") return "wash-only";
  if (item === "futon") return "dedicated";
  return "store";
}
