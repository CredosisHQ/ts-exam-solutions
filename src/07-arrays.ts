export const sum = (nums: number[]) => {
  return nums.reduce((total, n) => total + n, 0);
};

export const getNames = (users: { name: string }[]) => {
  return users.map((user) => user.name);
};

export const rowLengths = (matrix: number[][]) => {
  return matrix.map((row) => row.length);
};
