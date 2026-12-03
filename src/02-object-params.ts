export const getFullName = (user: { first: string; last: string }) => {
  return `${user.first} ${user.last}`;
};

type Point = { x: number; y: number };

export const distance = (a: Point, b: Point) => {
  return Math.hypot(a.x - b.x, a.y - b.y);
};
