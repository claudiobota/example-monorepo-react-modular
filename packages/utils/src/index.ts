export function noop(): void {}

export function identity<T>(x: T): T {
  return x;
}
