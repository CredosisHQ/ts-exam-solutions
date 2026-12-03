type User = { id: number; name: string };

export const delay = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

export const fetchUser = async (id: number): Promise<User> => {
  const res = await fetch(`https://example.com/users/${id}`);
  return res.json();
};

export const loadUsers = async (): Promise<User[]> => {
  const res = await fetch("https://example.com/users");
  return res.json();
};
