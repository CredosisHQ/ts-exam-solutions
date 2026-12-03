export let userId: string | number = "abc123";

export const switchToNumeric = () => {
  userId = 42;
};

export const inventory: Record<string, number> = {};
inventory.apples = 5;
inventory.pears = 3;
