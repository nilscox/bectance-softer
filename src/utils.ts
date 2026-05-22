export type Extend<A, B> = Omit<A, keyof B> & B;

export type Classes<Keys extends string> = Partial<{
  [K in Keys]: string;
}>;

export type SVGComponent = React.ComponentType<React.SVGProps<SVGSVGElement>>;

export const clone = window.structuredClone;

export function assert(value: unknown, error = new Error('Assertion error')): asserts value {
  if (!value) {
    throw error;
  }
}

export function defined<T>(value: T | null | undefined): T {
  assert(value);
  return value;
}

export async function wait(ms: number) {
  await new Promise((r) => setTimeout(r, ms));
}

export function hasId(id: string) {
  return <T extends { id: string }>(value: T) => value.id === id;
}
