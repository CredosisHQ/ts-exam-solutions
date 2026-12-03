export function createList<T>(): T[] {
  return [];
}

export const ids = new Set<number>();
export const lookup = new Map<string, number>();
export const names = createList<string>();
