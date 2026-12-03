export const power = (base: number, exponent?: number) => {
  return base ** (exponent ?? 2);
};

export const greetPerson = (name: string, greeting?: string) => {
  return `${greeting ?? "Hello"}, ${name}!`;
};
