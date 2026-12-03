type ParseResult = { ok: true; value: number } | { ok: false; error: string };

export const getLabel = (count: number): string =>
  count === 1 ? "item" : "items";

export const parseAge = (input: string): ParseResult => {
  const n = Number(input);
  if (Number.isNaN(n)) {
    return { ok: false, error: `"${input}" is not a number` };
  }
  return { ok: true, value: n };
};
